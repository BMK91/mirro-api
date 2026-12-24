import { HTTP_STATUS } from '../constants/httpStatus.js';
import { sendError } from './response.js';
export function parseBody(schema, body, res) {
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        sendError(res, parsed.error.flatten(), HTTP_STATUS.BAD_REQUEST);
        return null;
    }
    return parsed.data;
}
