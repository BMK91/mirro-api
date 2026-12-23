import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.js';
export declare const boardController: {
    list(req: AuthRequest, res: Response): Promise<void>;
    create(req: AuthRequest, res: Response): Promise<void>;
    getById(req: AuthRequest, res: Response): Promise<void>;
    rename(req: AuthRequest, res: Response): Promise<void>;
    remove(req: AuthRequest, res: Response): Promise<void>;
    share(req: AuthRequest, res: Response): Promise<void>;
    listMembers(req: AuthRequest, res: Response): Promise<void>;
    invite(req: AuthRequest, res: Response): Promise<void>;
    updateMemberRole(req: AuthRequest, res: Response): Promise<void>;
    removeMember(req: AuthRequest, res: Response): Promise<void>;
    save(req: AuthRequest, res: Response): Promise<void>;
    listHistory(req: AuthRequest, res: Response): Promise<void>;
    restoreHistoryVersion(req: AuthRequest, res: Response): Promise<void>;
    restoreBody(req: AuthRequest, res: Response): Promise<void>;
};
