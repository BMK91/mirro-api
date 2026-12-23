import { Comment } from '../../models/Comment.js';
export const commentRepository = {
    countUnread(boardId, userId, since) {
        const filter = {
            boardId,
            authorId: { $ne: userId },
        };
        if (since && !Number.isNaN(since.getTime())) {
            filter.createdAt = { $gt: since };
        }
        return Comment.countDocuments(filter);
    },
    findByBoardId(boardId) {
        return Comment.find({ boardId }).sort({ createdAt: 1 }).lean();
    },
    create(data) {
        return Comment.create(data);
    },
    resolve(commentId, boardId) {
        return Comment.findOneAndUpdate({ _id: commentId, boardId }, { resolved: true }, { new: true }).lean();
    },
};
