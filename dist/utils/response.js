import { HTTP_STATUS } from '../constants/httpStatus.js';
export function sendSuccess(res, data, status = HTTP_STATUS.OK) {
    res.status(status).json(data);
}
export function sendError(res, error, status = HTTP_STATUS.BAD_REQUEST) {
    res.status(status).json({ error });
}
