import { Server as SocketIOServer } from 'socket.io';
export declare function emitBoardUpdated(boardId: string, payload: {
    title: string;
}): void;
export declare function emitCommentCreated(boardId: string, comment: unknown): void;
export declare function emitNotificationCreated(userId: string, notification: unknown): void;
export declare function setupSocketServer(io: SocketIOServer): void;
