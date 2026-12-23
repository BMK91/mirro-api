import { env } from '../../config/env.js';
import { evalService } from './eval.service.js';
import { sendError, sendSuccess } from '../../utils/response.js';
export const evalController = {
    async createSession(_req, res) {
        if (!env.ENABLE_EVAL_HOOKS) {
            sendError(res, 'Not found', 404);
            return;
        }
        const session = await evalService.createSession();
        sendSuccess(res, session, 201);
    },
};
