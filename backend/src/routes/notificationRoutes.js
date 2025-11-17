import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  listNotifications,
  readNotification,
} from '../controllers/notificationController.js';

const router = Router();

router.use(authenticate);
router.get('/', listNotifications);
router.patch('/:id', readNotification);

export default router;

