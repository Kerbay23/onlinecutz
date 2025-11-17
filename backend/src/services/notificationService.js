import Notification from '../models/Notification.js';
import { emitAdminNotification } from '../sockets/adminSocket.js';

export async function createNotification({ type, message, payload, recipientRole = 'admin' }) {
  const notification = await Notification.create({
    type,
    message,
    payload,
    recipientRole,
  });

  emitAdminNotification(notification);
  return notification;
}

export async function markNotificationRead(id) {
  return Notification.findByIdAndUpdate(id, { readAt: new Date() }, { new: true });
}

