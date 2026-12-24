import { HTTP_STATUS, HTTP_STATUS_TEXT } from '../constants/httpStatus.js';
import { sendError } from '../utils/response.js';
export class AppError extends Error {
    status;
    constructor(message, status = HTTP_STATUS.INTERNAL_SERVER_ERROR) {
        super(message);
        this.status = status;
    }
}
export function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}
export function errorHandler(err, _req, res, _next) {
    if (err instanceof AppError) {
        sendError(res, err.message, err.status);
        return;
    }
    console.error('Unhandled error:', err);
    sendError(res, HTTP_STATUS_TEXT[HTTP_STATUS.INTERNAL_SERVER_ERROR], HTTP_STATUS.INTERNAL_SERVER_ERROR);
}
