import { z } from 'zod';
import { authService } from './auth.service.js';
import { clearAuthCookie, setAuthCookie } from '../../middleware/auth.js';
import { parseBody } from '../../utils/validate.js';
import { sendError, sendSuccess } from '../../utils/response.js';
const RegisterSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    name: z.string().min(1),
});
const LoginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});
export const authController = {
    async register(req, res) {
        const data = parseBody(RegisterSchema, req.body, res);
        if (!data)
            return;
        const result = await authService.register(data);
        if ('error' in result) {
            sendError(res, result.error, result.status);
            return;
        }
        setAuthCookie(res, result.token);
        sendSuccess(res, { user: result.user, defaultBoardId: result.defaultBoardId }, result.status);
    },
    async login(req, res) {
        const data = parseBody(LoginSchema, req.body, res);
        if (!data)
            return;
        const result = await authService.login(data);
        if ('error' in result) {
            sendError(res, result.error, result.status);
            return;
        }
        setAuthCookie(res, result.token);
        sendSuccess(res, { user: result.user }, result.status);
    },
    logout(_req, res) {
        clearAuthCookie(res);
        sendSuccess(res, { ok: true });
    },
    async me(req, res) {
        if (req.user.userId.startsWith('guest:')) {
            sendError(res, 'Unauthorized', 401);
            return;
        }
        const user = await authService.getCurrentUser(req.user.userId);
        if (!user) {
            clearAuthCookie(res);
            sendError(res, 'User not found', 404);
            return;
        }
        sendSuccess(res, { user });
    },
};
