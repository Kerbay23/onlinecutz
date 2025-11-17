import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { authorizeRoles } from '../middleware/authorize.js';
import {
  listOpeningHours,
  upsertOpeningHour,
} from '../controllers/openingHourController.js';

const router = Router();

router.get('/', listOpeningHours);
router.put(
  '/',
  authenticate,
  authorizeRoles('admin'),
  upsertOpeningHour
);

export default router;

