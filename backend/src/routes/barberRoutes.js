import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { authorizeRoles } from '../middleware/authorize.js';
import { upload } from '../middleware/upload.js';
import {
  listBarbers,
  createBarber,
  updateBarber,
  deleteBarber,
} from '../controllers/barberController.js';

const router = Router();

router.get('/', listBarbers);
router.post('/', authenticate, authorizeRoles('admin'), upload.single('photo'), createBarber);
router.patch('/:id', authenticate, authorizeRoles('admin'), upload.single('photo'), updateBarber);
router.delete('/:id', authenticate, authorizeRoles('admin'), deleteBarber);

export default router;

