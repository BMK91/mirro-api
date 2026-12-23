import type { Response } from 'express';
import { type HttpStatus } from '../constants/httpStatus.js';
export declare function sendSuccess<T extends Record<string, unknown>>(res: Response, data: T, status?: HttpStatus): void;
export declare function sendError(res: Response, error: unknown, status?: HttpStatus): void;
