import { Router } from 'express';
import { evalController } from './eval.controller.js';
import { asyncHandler } from '../../middleware/errorHandler.js';
const router = Router();
router.post('/session', asyncHandler(evalController.createSession));
export default router;
