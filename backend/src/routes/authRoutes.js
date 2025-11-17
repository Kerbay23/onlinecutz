import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { register, login, me, deleteAccount } from '../controllers/authController.js';

const router = Router();

router.post(
  '/register',
  [
    body('name').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    validateRequest,
  ],
  register
);

router.post(
  '/login',
  [body('email').isEmail(), body('password').notEmpty(), validateRequest],
  login
);

router.get('/me', authenticate, me);
router.delete('/me', authenticate, deleteAccount);

export default router;

