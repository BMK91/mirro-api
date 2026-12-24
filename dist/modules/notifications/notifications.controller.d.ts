import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.js';
export declare const notificationController: {
    markRead(req: AuthRequest, res: Response): Promise<void>;
};
