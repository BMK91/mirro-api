import jwt from 'jsonwebtoken';
import { hasRole } from '@mirro/shared';
import { env } from '../config/env.js';
import { HTTP_STATUS, HTTP_STATUS_TEXT } from '../constants/httpStatus.js';
import { Board } from '../models/Board.js';
import { ShareLink } from '../models/ShareLink.js';
import { sendError } from '../utils/response.js';
export const AUTH_COOKIE_NAME = 'mirro_token';
const AUTH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
function getAuthCookieOptions() {
    const isProd = env.NODE_ENV === 'production';
    return {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? 'none' : 'lax',
        path: '/',
        maxAge: AUTH_COOKIE_MAX_AGE_MS,
    };
}
export function setAuthCookie(res, token) {
    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
}
export function clearAuthCookie(res) {
    const { maxAge: _maxAge, ...opts } = getAuthCookieOptions();
    res.clearCookie(AUTH_COOKIE_NAME, opts);
}
export function parseCookieHeader(header) {
    const cookies = {};
    if (!header)
        return cookies;
    for (const part of header.split(';')) {
        const idx = part.indexOf('=');
        if (idx === -1)
            continue;
        const key = part.slice(0, idx).trim();
        const rawValue = part.slice(idx + 1).trim();
        if (!key)
            continue;
        try {
            cookies[key] = decodeURIComponent(rawValue);
        }
        catch {
            cookies[key] = rawValue;
        }
    }
    return cookies;
}
export function getAuthTokenFromRequest(req) {
    const cookies = parseCookieHeader(req.headers.cookie);
    if (cookies[AUTH_COOKIE_NAME]) {
        return cookies[AUTH_COOKIE_NAME];
    }
    const header = req.headers.authorization;
    if (header && header.startsWith('Bearer ')) {
        return header.slice(7);
    }
    return undefined;
}
export function signToken(payload) {
    return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '7d' });
}
export function verifyToken(token) {
    return jwt.verify(token, env.JWT_SECRET);
}
export function requireAuth(req, res, next) {
    const token = getAuthTokenFromRequest(req);
    if (token) {
        try {
            req.user = verifyToken(token);
            next();
            return;
        }
        catch {
            clearAuthCookie(res);
            sendError(res, 'Invalid token', HTTP_STATUS.UNAUTHORIZED);
            return;
        }
    }
    const shareToken = req.query.share ||
        req.headers['x-share-token'];
    if (shareToken) {
        req.user = { userId: `guest:${shareToken}`, email: 'guest@mirro.local', name: 'Guest' };
        next();
        return;
    }
    sendError(res, HTTP_STATUS_TEXT[HTTP_STATUS.UNAUTHORIZED], HTTP_STATUS.UNAUTHORIZED);
}
export async function resolveBoardRole(boardId, userId, shareToken) {
    const board = await Board.findById(boardId).lean();
    if (!board)
        return null;
    const tokenToCheck = shareToken ?? (userId.startsWith('guest:') ? userId.slice(6) : undefined);
    const isGuest = userId.startsWith('guest:');
    if (tokenToCheck) {
        const link = await ShareLink.findOne({ boardId, token: tokenToCheck }).lean();
        if (link) {
            if (link.expiresAt && link.expiresAt <= new Date()) {
                return null;
            }
            // Guests (unauthenticated) are always restricted to read-only viewer access
            return isGuest ? 'viewer' : link.role;
        }
        if (board.shareToken === tokenToCheck) {
            return isGuest ? 'viewer' : board.shareRole || 'viewer';
        }
        if (isGuest)
            return null;
    }
    if (board.ownerId.toString() === userId)
        return 'owner';
    const perm = board.permissions.find((p) => p.userId.toString() === userId);
    return perm ? perm.role : null;
}
export function requireBoardRole(minRole) {
    return async (req, res, next) => {
        try {
            if (!req.user) {
                sendError(res, HTTP_STATUS_TEXT[HTTP_STATUS.UNAUTHORIZED], HTTP_STATUS.UNAUTHORIZED);
                return;
            }
            const boardId = req.params.boardId;
            if (!boardId) {
                sendError(res, 'Missing boardId', HTTP_STATUS.BAD_REQUEST);
                return;
            }
            const shareToken = req.query.share ||
                req.headers['x-share-token'];
            const role = await resolveBoardRole(boardId, req.user.userId, shareToken);
            if (!role || !hasRole(role, minRole)) {
                sendError(res, HTTP_STATUS_TEXT[HTTP_STATUS.FORBIDDEN], HTTP_STATUS.FORBIDDEN);
                return;
            }
            req.boardRole = role;
            next();
        }
        catch (err) {
            next(err);
        }
    };
}
