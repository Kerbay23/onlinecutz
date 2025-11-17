import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { getBarberRecommendation, getHaircutAdvice } from '../controllers/aiController.js';

const router = Router();

router.post(
  '/recommend-barber',
  authenticate,
  [body('serviceId').notEmpty(), validateRequest],
  getBarberRecommendation
);

router.post(
  '/haircut-advice',
  authenticate,
  [body('prompt').isLength({ min: 5 }), validateRequest],
  getHaircutAdvice
);

export default router;

