import { Router } from 'express';
import { env } from '../config/env.js';
import authRoutes from '../modules/auth/auth.routes.js';
import workspaceRoutes from '../modules/workspaces/workspaces.routes.js';
import boardRoutes from '../modules/boards/boards.routes.js';
import objectRoutes from '../modules/objects/objects.routes.js';
import commentRoutes from '../modules/comments/comments.routes.js';
import notificationRoutes from '../modules/notifications/notifications.routes.js';
import evalRoutes from '../modules/eval/eval.routes.js';
const router = Router();
router.get('/health', (_req, res) => {
    res.json({ ok: true });
});
router.get('/wake', (_req, res) => {
    const appUrl = env.CORS_ORIGIN.split(',')[0]?.trim();
    if (appUrl && /^https?:\/\//.test(appUrl)) {
        res.redirect(302, appUrl);
        return;
    }
    res.json({ ok: true, status: 'awake', timestamp: Date.now() });
});
router.use('/auth', authRoutes);
router.use('/workspaces', workspaceRoutes);
router.use('/boards', boardRoutes);
router.use('/boards/:boardId/objects', objectRoutes);
router.use('/boards/:boardId/comments', commentRoutes);
router.use('/notifications', notificationRoutes);
router.use('/eval', evalRoutes);
export default router;
