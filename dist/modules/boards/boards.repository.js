import { Board } from '../../models/Board.js';
import { BoardMember } from '../../models/BoardMember.js';
import { ShareLink } from '../../models/ShareLink.js';
import { Comment } from '../../models/Comment.js';
import { Notification } from '../../models/Notification.js';
import { BoardSnapshot } from '../../models/BoardSnapshot.js';
import { BoardUpdate } from '../../models/BoardUpdate.js';
export const boardRepository = {
    findByUserId(userId) {
        return Board.find({
            $or: [{ ownerId: userId }, { 'permissions.userId': userId }],
        })
            .sort({ updatedAt: -1 })
            .lean();
    },
    findByWorkspaceId(workspaceId) {
        return Board.find({ workspaceId }).sort({ updatedAt: -1 }).lean();
    },
    findById(boardId) {
        return Board.findById(boardId);
    },
    findByIdLean(boardId) {
        return Board.findById(boardId).lean();
    },
    async createWithOwner(data) {
        const board = await Board.create({
            workspaceId: data.workspaceId,
            title: data.title,
            ownerId: data.ownerId,
            shareToken: data.shareToken,
            permissions: [{ userId: data.ownerId, role: 'owner' }],
        });
        await BoardMember.create({
            boardId: board._id,
            userId: data.ownerId,
            role: 'owner',
        });
        return board;
    },
    updateTitle(boardId, title) {
        return Board.findByIdAndUpdate(boardId, { title }, { new: true }).lean();
    },
    updateShareRole(boardId, shareRole) {
        return Board.findByIdAndUpdate(boardId, { shareRole }, { new: true }).lean();
    },
    async upsertMember(boardId, userId, role) {
        await BoardMember.updateOne({ boardId, userId }, { $set: { role } }, { upsert: true });
    },
    async removeMember(boardId, userId) {
        await BoardMember.deleteOne({ boardId, userId });
    },
    async createInviteNotification(data) {
        await Notification.create({
            userId: data.userId,
            boardId: data.boardId,
            type: 'invite',
            message: data.message,
        });
    },
    async deleteWithRelations(boardId) {
        const deleted = await Board.findByIdAndDelete(boardId).lean();
        if (!deleted)
            return false;
        await Promise.all([
            BoardMember.deleteMany({ boardId }),
            ShareLink.deleteMany({ boardId }),
            Comment.deleteMany({ boardId }),
            Notification.deleteMany({ boardId }),
            BoardSnapshot.deleteMany({ boardId }),
            BoardUpdate.deleteMany({ boardId }),
        ]);
        return true;
    },
};
