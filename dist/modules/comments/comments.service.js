import { commentRepository } from './comments.repository.js';
import { emitCommentCreated } from '../../realtime/socketServer.js';
export const commentService = {
    getUnreadCount(boardId, userId, sinceParam) {
        const since = sinceParam ? new Date(sinceParam) : null;
        return commentRepository.countUnread(boardId, userId, since);
    },
    listComments(boardId) {
        return commentRepository.findByBoardId(boardId);
    },
    async createComment(input) {
        const comment = await commentRepository.create({
            boardId: input.boardId,
            objectId: input.objectId,
            authorId: input.authorId,
            authorName: input.authorName,
            text: input.text,
            mentions: input.mentions ?? [],
        });
        const payload = {
            _id: comment._id.toString(),
            boardId: comment.boardId.toString(),
            objectId: comment.objectId,
            authorId: comment.authorId.toString(),
            authorName: comment.authorName,
            text: comment.text,
            mentions: comment.mentions.map((m) => m.toString()),
            resolved: comment.resolved,
            createdAt: comment.createdAt,
        };
        emitCommentCreated(input.boardId, payload);
        return payload;
    },
    resolveComment(commentId, boardId) {
        return commentRepository.resolve(commentId, boardId);
    },
};
