import { z } from 'zod';
import { commentService } from './comments.service.js';
import { parseBody } from '../../utils/validate.js';
import { sendError, sendSuccess } from '../../utils/response.js';
export const commentController = {
    async unreadCount(req, res) {
        const since = req.query.since ? String(req.query.since) : undefined;
        const count = await commentService.getUnreadCount(req.params.boardId, req.user.userId, since);
        sendSuccess(res, { count });
    },
    async list(req, res) {
        const comments = await commentService.listComments(req.params.boardId);
        sendSuccess(res, { comments });
    },
    async create(req, res) {
        const data = parseBody(z.object({
            objectId: z.string().min(1),
            text: z.string().min(1),
            mentions: z.array(z.string()).optional(),
        }), req.body, res);
        if (!data)
            return;
        const comment = await commentService.createComment({
            boardId: req.params.boardId,
            objectId: data.objectId,
            authorId: req.user.userId,
            authorName: req.user.name,
            text: data.text,
            mentions: data.mentions,
        });
        sendSuccess(res, { comment }, 201);
    },
    async resolve(req, res) {
        const comment = await commentService.resolveComment(req.params.commentId, req.params.boardId);
        if (!comment) {
            sendError(res, 'Comment not found', 404);
            return;
        }
        sendSuccess(res, { comment });
    },
};
