import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.js';
export declare const objectController: {
    list(req: AuthRequest, res: Response): Promise<void>;
    create(req: AuthRequest, res: Response): Promise<void>;
    update(req: AuthRequest, res: Response): Promise<void>;
    remove(req: AuthRequest, res: Response): Promise<void>;
};
