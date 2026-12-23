import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { type HttpStatus } from '../constants/httpStatus.js';
export declare class AppError extends Error {
    readonly status: HttpStatus;
    constructor(message: string, status?: HttpStatus);
}
export declare function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>): RequestHandler;
export declare function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void;
