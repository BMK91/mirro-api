import { CreateObjectInputSchema, UpdateObjectInputSchema } from '@mirro/shared';
import { objectService } from './objects.service.js';
import { parseBody } from '../../utils/validate.js';
import { sendError, sendSuccess } from '../../utils/response.js';
export const objectController = {
    async list(req, res) {
        const objects = await objectService.getObjects(req.params.boardId);
        sendSuccess(res, { objects });
    },
    async create(req, res) {
        const data = parseBody(CreateObjectInputSchema, req.body, res);
        if (!data)
            return;
        const obj = await objectService.createObject(req.params.boardId, data, req.user.userId);
        sendSuccess(res, { id: obj.id, object: obj }, 201);
    },
    async update(req, res) {
        const data = parseBody(UpdateObjectInputSchema, req.body, res);
        if (!data)
            return;
        const updated = await objectService.updateObject(req.params.boardId, req.params.id, data);
        if (!updated) {
            sendError(res, 'Object not found', 404);
            return;
        }
        sendSuccess(res, { object: updated });
    },
    async remove(req, res) {
        const deleted = await objectService.deleteObject(req.params.boardId, req.params.id);
        if (!deleted) {
            sendError(res, 'Object not found', 404);
            return;
        }
        sendSuccess(res, { deleted: true, id: req.params.id });
    },
};
