import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { authorizeRoles } from '../middleware/authorize.js';
import { upload } from '../middleware/upload.js';
import { validateRequest } from '../middleware/validateRequest.js';
import {
  listServices,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';

const router = Router();

router.get('/', listServices);

router.post(
  '/',
  authenticate,
  authorizeRoles('admin'),
  upload.single('image'),
  [body('name').notEmpty(), body('price').isNumeric(), body('duration').isNumeric(), validateRequest],
  createService
);

router.patch(
  '/:id',
  authenticate,
  authorizeRoles('admin'),
  upload.single('image'),
  validateRequest,
  updateService
);

router.delete('/:id', authenticate, authorizeRoles('admin'), deleteService);

export default router;

