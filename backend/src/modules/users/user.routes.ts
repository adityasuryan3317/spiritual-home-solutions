import { Router } from 'express';
import { UserController } from './user.controller.js';
import { requireAuth } from '../../middleware/requireAuth.js';

const router = Router();

router.get('/me', requireAuth, UserController.getMe);

export const userRouter = router;
