import { z } from 'zod';
import { workspaceService } from './workspaces.service.js';
import { parseBody } from '../../utils/validate.js';
import { sendSuccess } from '../../utils/response.js';
export const workspaceController = {
    async list(req, res) {
        const workspaces = await workspaceService.listForUser(req.user.userId);
        sendSuccess(res, { workspaces });
    },
    async create(req, res) {
        const data = parseBody(z.object({ name: z.string().min(1) }), req.body, res);
        if (!data)
            return;
        const workspace = await workspaceService.createWorkspace(req.user.userId, data.name);
        sendSuccess(res, { workspace }, 201);
    },
    async listBoards(req, res) {
        const boards = await workspaceService.listBoards(req.params.id);
        sendSuccess(res, { boards });
    },
    async createBoard(req, res) {
        const data = parseBody(z.object({ title: z.string().min(1).default('Untitled Board') }), req.body, res);
        if (!data)
            return;
        const board = await workspaceService.createBoard(req.params.id, req.user.userId, data.title);
        sendSuccess(res, { board }, 201);
    },
};
