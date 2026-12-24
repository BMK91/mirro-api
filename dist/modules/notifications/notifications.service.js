import { notificationRepository } from './notifications.repository.js';
import { boardRepository } from '../boards/boards.repository.js';
import { emitNotificationCreated } from '../../realtime/socketServer.js';
export const notificationService = {
    async notifyCommentCreated(input) {
        const board = await boardRepository.findByIdLean(input.boardId);
        if (!board)
            return;
        const boardTitle = board.title || 'Untitled board';
        // Collect all unique board member IDs (owner + invited permissions)
        const memberIds = new Set();
        if (board.ownerId)
            memberIds.add(board.ownerId.toString());
        for (const perm of board.permissions ?? []) {
            if (perm.userId)
                memberIds.add(perm.userId.toString());
        }
        const mentionSet = new Set((input.mentions ?? []).map(String));
        const hasMentions = mentionSet.size > 0;
        // If @mentions are present, notify ONLY mentioned board members (excluding author).
        // Otherwise, notify all other board members (excluding author).
        const recipients = [];
        for (const uid of memberIds) {
            if (uid === input.authorId)
                continue;
            if (hasMentions && !mentionSet.has(uid))
                continue;
            recipients.push(uid);
        }
        if (recipients.length === 0)
            return;
        const type = hasMentions ? 'mention' : 'comment';
        const message = input.text.trim();
        const docs = await notificationRepository.createMany(recipients.map((userId) => ({
            userId,
            boardId: input.boardId,
            commentId: input.commentId,
            type,
            message,
        })));
        const createdAt = new Date().toISOString();
        docs.forEach((doc) => {
            emitNotificationCreated(doc.userId.toString(), {
                _id: doc._id.toString(),
                boardId: input.boardId,
                boardTitle,
                commentId: input.commentId,
                authorName: input.authorName,
                type,
                message,
                createdAt,
            });
        });
    },
    markRead(notificationId, userId) {
        return notificationRepository.markRead(notificationId, userId);
    },
};
