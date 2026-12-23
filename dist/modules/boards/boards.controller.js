import { z } from 'zod';
import { AssignableRoleSchema, RoleSchema } from '@mirro/shared';
import { boardService } from './boards.service.js';
import { parseBody } from '../../utils/validate.js';
import { sendError, sendSuccess } from '../../utils/response.js';
export const boardController = {
    async list(req, res) {
        const boards = await boardService.listBoardsForUser(req.user.userId);
        sendSuccess(res, { boards });
    },
    async create(req, res) {
        const data = parseBody(z.object({
            workspaceId: z.string().min(1),
            title: z.string().min(1).default('Untitled Board'),
        }), req.body, res);
        if (!data)
            return;
        const board = await boardService.createBoard(data.workspaceId, req.user.userId, data.title);
        sendSuccess(res, { board }, 201);
    },
    async getById(req, res) {
        const board = await boardService.getBoardById(req.params.boardId);
        sendSuccess(res, { board, role: req.boardRole });
    },
    async rename(req, res) {
        const data = parseBody(z.object({ title: z.string().trim().min(1).max(120) }), req.body, res);
        if (!data)
            return;
        const board = await boardService.renameBoard(req.params.boardId, data.title);
        if (!board) {
            sendError(res, 'Board not found', 404);
            return;
        }
        sendSuccess(res, { board });
    },
    async remove(req, res) {
        const deleted = await boardService.deleteBoard(req.params.boardId);
        if (!deleted) {
            sendError(res, 'Board not found', 404);
            return;
        }
        sendSuccess(res, { deleted: true, id: req.params.boardId });
    },
    async share(req, res) {
        const data = parseBody(z.object({ shareRole: RoleSchema }), req.body, res);
        if (!data)
            return;
        const board = await boardService.updateShareRole(req.params.boardId, data.shareRole);
        sendSuccess(res, { shareToken: board?.shareToken, shareRole: board?.shareRole });
    },
    async listMembers(req, res) {
        const members = await boardService.listMembers(req.params.boardId);
        if (!members) {
            sendError(res, 'Board not found', 404);
            return;
        }
        sendSuccess(res, { members });
    },
    async invite(req, res) {
        const data = parseBody(z.object({
            email: z.string().trim().email().transform((v) => v.toLowerCase()),
            role: AssignableRoleSchema,
        }), req.body, res);
        if (!data)
            return;
        const result = await boardService.inviteMember(req.params.boardId, req.user.name, data.email, data.role);
        if ('error' in result) {
            sendError(res, result.error, result.status);
            return;
        }
        sendSuccess(res, { member: result.member }, result.status);
    },
    async updateMemberRole(req, res) {
        const data = parseBody(z.object({ role: AssignableRoleSchema }), req.body, res);
        if (!data)
            return;
        const result = await boardService.updateMemberRole(req.params.boardId, req.params.userId, data.role);
        if ('error' in result) {
            sendError(res, result.error, result.status);
            return;
        }
        sendSuccess(res, { updated: true, userId: result.userId, role: result.role });
    },
    async removeMember(req, res) {
        const result = await boardService.removeMember(req.params.boardId, req.params.userId);
        if ('error' in result) {
            sendError(res, result.error, result.status);
            return;
        }
        sendSuccess(res, { removed: true, userId: result.userId });
    },
    async save(req, res) {
        const version = await boardService.saveSnapshot(req.params.boardId);
        sendSuccess(res, { saved: true, version });
    },
    async listHistory(req, res) {
        const versions = await boardService.listVersions(req.params.boardId);
        sendSuccess(res, { versions });
    },
    async restoreHistoryVersion(req, res) {
        const version = Number(req.params.version);
        if (!Number.isInteger(version) || version <= 0) {
            sendError(res, 'Invalid version number', 400);
            return;
        }
        const ok = await boardService.restoreVersion(req.params.boardId, version);
        if (!ok) {
            sendError(res, 'Version not found', 404);
            return;
        }
        sendSuccess(res, { restored: true, version });
    },
    async restoreBody(req, res) {
        const data = parseBody(z.object({ version: z.number().int().positive() }), req.body, res);
        if (!data)
            return;
        const ok = await boardService.restoreVersion(req.params.boardId, data.version);
        if (!ok) {
            sendError(res, 'Version not found', 404);
            return;
        }
        sendSuccess(res, { restored: true, version: data.version });
    },
};
