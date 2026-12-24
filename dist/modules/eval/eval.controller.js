import { env } from '../../config/env.js';
import { HTTP_STATUS, HTTP_STATUS_TEXT } from '../../constants/httpStatus.js';
import { evalService } from './eval.service.js';
import { sendError, sendSuccess } from '../../utils/response.js';
export const evalController = {
    async createSession(_req, res) {
        if (!env.ENABLE_EVAL_HOOKS) {
            sendError(res, HTTP_STATUS_TEXT[HTTP_STATUS.NOT_FOUND], HTTP_STATUS.NOT_FOUND);
            return;
        }
        const session = await evalService.createSession();
        sendSuccess(res, session, HTTP_STATUS.CREATED);
    },
};
