import type { Request, Response, NextFunction } from 'express';
import { type Role } from '@mirro/shared';
export declare const AUTH_COOKIE_NAME = "mirro_token";
export interface AuthPayload {
    userId: string;
    email: string;
    name: string;
}
export interface AuthRequest extends Request {
    user?: AuthPayload;
    boardRole?: Role;
}
export declare function setAuthCookie(res: Response, token: string): void;
export declare function clearAuthCookie(res: Response): void;
export declare function parseCookieHeader(header?: string): Record<string, string>;
export declare function getAuthTokenFromRequest(req: Request): string | undefined;
export declare function signToken(payload: AuthPayload): string;
export declare function verifyToken(token: string): AuthPayload;
export declare function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void;
export declare function resolveBoardRole(boardId: string, userId: string, shareToken?: string): Promise<Role | null>;
export declare function requireBoardRole(minRole: Role): (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
