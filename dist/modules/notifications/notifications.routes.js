import { Router } from 'express';
import { notificationController } from './notifications.controller.js';
import { requireAuth } from '../../middleware/auth.js';
import { asyncHandler } from '../../middleware/errorHandler.js';
const router = Router();
router.use(requireAuth);
router.patch('/:id/read', asyncHandler(notificationController.markRead));
export default router;
