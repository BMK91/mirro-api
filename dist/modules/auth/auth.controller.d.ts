import type { Request, Response } from 'express';
import { type AuthRequest } from '../../middleware/auth.js';
export declare const authController: {
    register(req: Request, res: Response): Promise<void>;
    login(req: Request, res: Response): Promise<void>;
    logout(_req: Request, res: Response): void;
    me(req: AuthRequest, res: Response): Promise<void>;
};
