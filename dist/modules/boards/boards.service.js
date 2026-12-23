import { v4 as uuidv4 } from 'uuid';
import { Role as RoleEnum } from '@mirro/shared';
import { boardRepository } from './boards.repository.js';
import { userRepository } from '../auth/user.repository.js';
import { docManager } from '../../yjs/DocManager.js';
import { emitBoardUpdated } from '../../realtime/socketServer.js';
export const boardService = {
    async listBoardsForUser(userId) {
        const boards = await boardRepository.findByUserId(userId);
        const ownerIds = Array.from(new Set(boards.map((b) => b.ownerId.toString())));
        const owners = await userRepository.findManyByIds(ownerIds);
        const ownerMap = new Map(owners.map((u) => [u._id.toString(), u]));
        return boards.map((b) => {
            const ownerIdStr = b.ownerId.toString();
            const isOwner = ownerIdStr === userId;
            const perm = b.permissions.find((p) => p.userId.toString() === userId);
            const role = isOwner ? RoleEnum.OWNER : perm?.role ?? RoleEnum.VIEWER;
            const owner = ownerMap.get(ownerIdStr);
            const sharedCount = b.permissions.filter((p) => p.userId.toString() !== ownerIdStr).length;
            return {
                ...b,
                role,
                isShared: !isOwner,
                ownerName: owner?.name ?? 'Unknown',
                ownerEmail: owner?.email ?? '',
                sharedCount,
            };
        });
    },
    createBoard(workspaceId, userId, title) {
        return boardRepository.createWithOwner({
            workspaceId,
            title,
            ownerId: userId,
            shareToken: uuidv4(),
        });
    },
    getBoardById(boardId) {
        return boardRepository.findByIdLean(boardId);
    },
    async renameBoard(boardId, title) {
        const board = await boardRepository.updateTitle(boardId, title);
        if (!board)
            return null;
        emitBoardUpdated(boardId, { title: board.title });
        return board;
    },
    deleteBoard(boardId) {
        return boardRepository.deleteWithRelations(boardId);
    },
    updateShareRole(boardId, shareRole) {
        return boardRepository.updateShareRole(boardId, shareRole);
    },
    async listMembers(boardId) {
        const board = await boardRepository.findByIdLean(boardId);
        if (!board)
            return null;
        const userIds = board.permissions.map((p) => p.userId);
        const users = await userRepository.findManyByIds(userIds);
        const userMap = new Map(users.map((u) => [u._id.toString(), u]));
        return board.permissions
            .map((p) => {
            const u = userMap.get(p.userId.toString());
            if (!u)
                return null;
            return {
                userId: u._id.toString(),
                name: u.name,
                email: u.email,
                avatarColor: u.avatarColor,
                role: p.role,
            };
        })
            .filter(Boolean);
    },
    async inviteMember(boardId, inviterName, email, role) {
        const targetUser = await userRepository.findByEmailLean(email);
        if (!targetUser) {
            return { status: 404, error: 'No user found with that email' };
        }
        const board = await boardRepository.findById(boardId);
        if (!board) {
            return { status: 404, error: 'Board not found' };
        }
        if (board.ownerId.toString() === targetUser._id.toString()) {
            return { status: 400, error: 'User is already the owner of this board' };
        }
        const existing = board.permissions.find((p) => p.userId.toString() === targetUser._id.toString());
        if (existing) {
            existing.role = role;
        }
        else {
            board.permissions.push({ userId: targetUser._id, role });
        }
        await board.save();
        await boardRepository.upsertMember(boardId, targetUser._id.toString(), role);
        await boardRepository.createInviteNotification({
            userId: targetUser._id.toString(),
            boardId,
            message: `${inviterName} shared "${board.title}" with you as ${role}`,
        });
        return {
            status: 201,
            member: {
                userId: targetUser._id.toString(),
                name: targetUser.name,
                email: targetUser.email,
                avatarColor: targetUser.avatarColor,
                role,
            },
        };
    },
    async updateMemberRole(boardId, targetUserId, role) {
        const board = await boardRepository.findById(boardId);
        if (!board)
            return { status: 404, error: 'Board not found' };
        if (board.ownerId.toString() === targetUserId) {
            return { status: 400, error: 'Cannot change the owner role' };
        }
        const existing = board.permissions.find((p) => p.userId.toString() === targetUserId);
        if (!existing)
            return { status: 404, error: 'Member not found' };
        existing.role = role;
        await board.save();
        await boardRepository.upsertMember(boardId, targetUserId, role);
        return { status: 200, userId: targetUserId, role };
    },
    async removeMember(boardId, targetUserId) {
        const board = await boardRepository.findById(boardId);
        if (!board)
            return { status: 404, error: 'Board not found' };
        if (board.ownerId.toString() === targetUserId) {
            return { status: 400, error: 'Cannot remove the owner' };
        }
        board.permissions = board.permissions.filter((p) => p.userId.toString() !== targetUserId);
        await board.save();
        await boardRepository.removeMember(boardId, targetUserId);
        return { status: 200, userId: targetUserId };
    },
    saveSnapshot(boardId) {
        return docManager.compactSnapshot(boardId);
    },
    listVersions(boardId) {
        return docManager.listVersions(boardId);
    },
    restoreVersion(boardId, version) {
        return docManager.restoreVersion(boardId, version);
    },
};
