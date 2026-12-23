import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.js';
export declare const commentController: {
    unreadCount(req: AuthRequest, res: Response): Promise<void>;
    list(req: AuthRequest, res: Response): Promise<void>;
    create(req: AuthRequest, res: Response): Promise<void>;
    resolve(req: AuthRequest, res: Response): Promise<void>;
};
