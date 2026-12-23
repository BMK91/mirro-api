import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.js';
export declare const workspaceController: {
    list(req: AuthRequest, res: Response): Promise<void>;
    create(req: AuthRequest, res: Response): Promise<void>;
    listBoards(req: AuthRequest, res: Response): Promise<void>;
    createBoard(req: AuthRequest, res: Response): Promise<void>;
};
