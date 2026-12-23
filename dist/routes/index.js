import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes.js';
import workspaceRoutes from '../modules/workspaces/workspaces.routes.js';
import boardRoutes from '../modules/boards/boards.routes.js';
import objectRoutes from '../modules/objects/objects.routes.js';
import commentRoutes from '../modules/comments/comments.routes.js';
import evalRoutes from '../modules/eval/eval.routes.js';
const router = Router();
router.get('/health', (_req, res) => {
    res.json({ ok: true });
});
router.use('/auth', authRoutes);
router.use('/workspaces', workspaceRoutes);
router.use('/boards', boardRoutes);
router.use('/boards/:boardId/objects', objectRoutes);
router.use('/boards/:boardId/comments', commentRoutes);
router.use('/eval', evalRoutes);
export default router;
