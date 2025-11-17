import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { authorizeRoles } from '../middleware/authorize.js';
import { upload } from '../middleware/upload.js';
import {
  listGallery,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../controllers/galleryController.js';

const router = Router();

router.get('/', listGallery);
router.post('/', authenticate, authorizeRoles('admin'), upload.single('image'), createGalleryItem);
router.patch('/:id', authenticate, authorizeRoles('admin'), upload.single('image'), updateGalleryItem);
router.delete('/:id', authenticate, authorizeRoles('admin'), deleteGalleryItem);

export default router;

