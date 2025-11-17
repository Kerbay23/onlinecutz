import { Router } from 'express';
import authRoutes from './authRoutes.js';
import serviceRoutes from './serviceRoutes.js';
import barberRoutes from './barberRoutes.js';
import galleryRoutes from './galleryRoutes.js';
import openingHourRoutes from './openingHourRoutes.js';
import appointmentRoutes from './appointmentRoutes.js';
import notificationRoutes from './notificationRoutes.js';
import aiRoutes from './aiRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/services', serviceRoutes);
router.use('/barbers', barberRoutes);
router.use('/gallery', galleryRoutes);
router.use('/opening-hours', openingHourRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/notifications', notificationRoutes);
router.use('/ai', aiRoutes);

export default router;

