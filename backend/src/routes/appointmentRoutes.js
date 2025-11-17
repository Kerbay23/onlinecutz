import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { authorizeRoles } from '../middleware/authorize.js';
import { validateRequest } from '../middleware/validateRequest.js';
import {
  listAppointments,
  createAppointment,
  updateAppointment,
  cancelAppointment,
} from '../controllers/appointmentController.js';

const router = Router();

router.use(authenticate);

router.get('/', listAppointments);

router.post(
  '/',
  authorizeRoles('customer', 'admin'),
  [
    body('serviceId').notEmpty(),
    body('barberId').notEmpty(),
    body('startTime').notEmpty(),
    validateRequest,
  ],
  createAppointment
);

router.patch('/:id', authorizeRoles('customer', 'admin'), updateAppointment);
router.delete('/:id', authorizeRoles('customer', 'admin'), cancelAppointment);

export default router;

