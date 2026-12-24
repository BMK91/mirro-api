import * as syncProtocol from 'y-protocols/sync';
import * as encoding from 'lib0/encoding';
import * as decoding from 'lib0/decoding';
import { AUTH_COOKIE_NAME, parseCookieHeader, resolveBoardRole, verifyToken, } from '../middleware/auth.js';
import { docManager } from '../yjs/DocManager.js';
let activeIo = null;
export function emitBoardUpdated(boardId, payload) {
    activeIo?.to(boardId).emit('board-updated', { boardId, ...payload });
}
export function emitCommentCreated(boardId, comment) {
    activeIo?.to(boardId).emit('comment-created', { boardId, comment });
}
export function emitNotificationCreated(userId, notification) {
    activeIo?.to(`user:${userId}`).emit('notification-created', notification);
}
export function setupSocketServer(io) {
    activeIo = io;
    // Broadcast Yjs updates from REST API or other sockets to all clients in the board room
    docManager.onUpdate((boardId, update, origin) => {
        const encoder = encoding.createEncoder();
        syncProtocol.writeUpdate(encoder, update);
        const payload = encoding.toUint8Array(encoder);
        const sourceSocketId = typeof origin === 'string' && origin.startsWith('socket:') ? origin.slice(7) : null;
        if (sourceSocketId) {
            io.to(boardId).except(sourceSocketId).emit('yjs-sync', payload);
        }
        else {
            io.to(boardId).emit('yjs-sync', payload);
        }
    });
    io.use(async (socket, next) => {
        try {
            const cookies = parseCookieHeader(socket.handshake.headers.cookie);
            const token = cookies[AUTH_COOKIE_NAME] ||
                socket.handshake.auth?.token;
            const shareToken = socket.handshake.auth?.shareToken;
            const boardId = socket.handshake.query?.boardId;
            if (!token && !shareToken) {
                return next(new Error('Missing credentials'));
            }
            if (token) {
                const user = verifyToken(token);
                socket.userId = user.userId;
                socket.userName = user.name;
                if (boardId) {
                    const role = await resolveBoardRole(boardId, user.userId, shareToken);
                    if (!role)
                        return next(new Error('Forbidden'));
                    socket.boardId = boardId;
                    socket.role = role;
                }
                return next();
            }
            if (!boardId) {
                return next(new Error('Missing boardId'));
            }
            const role = await resolveBoardRole(boardId, `guest:${shareToken}`, shareToken);
            if (!role)
                return next(new Error('Forbidden'));
            socket.userId = `guest:${shareToken}`;
            socket.userName = 'Guest';
            socket.boardId = boardId;
            socket.role = role;
            next();
        }
        catch {
            next(new Error('Unauthorized'));
        }
    });
    io.on('connection', async (socket) => {
        if (socket.userId && !socket.userId.startsWith('guest:')) {
            await socket.join(`user:${socket.userId}`);
        }
        const boardId = socket.boardId;
        const role = socket.role;
        if (!boardId || !role) {
            return;
        }
        await socket.join(boardId);
        const doc = await docManager.getDoc(boardId);
        // Send SyncStep1 to client
        const encoder = encoding.createEncoder();
        syncProtocol.writeSyncStep1(encoder, doc);
        socket.emit('yjs-sync', encoding.toUint8Array(encoder));
        socket.on('yjs-sync', async (data) => {
            const buf = data instanceof Uint8Array ? data : new Uint8Array(data);
            const decoder = decoding.createDecoder(buf);
            const replyEncoder = encoding.createEncoder();
            const messageType = decoding.readVarUint(decoder);
            if (messageType === syncProtocol.messageYjsSyncStep1) {
                syncProtocol.readSyncStep1(decoder, replyEncoder, doc);
                if (encoding.length(replyEncoder) > 0) {
                    socket.emit('yjs-sync', encoding.toUint8Array(replyEncoder));
                }
            }
            else if (messageType === syncProtocol.messageYjsSyncStep2 || messageType === syncProtocol.messageYjsUpdate) {
                const update = decoding.readVarUint8Array(decoder);
                const applied = await docManager.applyClientUpdate(boardId, update, socket.id, role);
                if (!applied) {
                    socket.emit('yjs-error', { error: 'Forbidden: read-only role' });
                }
            }
        });
        socket.on('yjs-awareness', (data) => {
            socket.to(boardId).emit('yjs-awareness', data);
        });
    });
}
