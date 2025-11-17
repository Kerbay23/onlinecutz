import Notification from '../models/Notification.js';
import { markNotificationRead } from '../services/notificationService.js';

export async function listNotifications(req, res) {
  const filter =
    req.user.role === 'admin' ? {} : { recipientRole: { $in: ['customer', 'all'] } };
  const notifications = await Notification.find(filter).sort({ createdAt: -1 });
  res.json(notifications);
}

export async function readNotification(req, res) {
  const notification = await markNotificationRead(req.params.id);
  if (!notification) return res.status(404).json({ message: 'Not found' });
  res.json(notification);
}

