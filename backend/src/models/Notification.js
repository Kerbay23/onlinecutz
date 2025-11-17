import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['booking', 'reschedule', 'cancel', 'hours', 'general'],
      required: true,
    },
    message: { type: String, required: true },
    payload: mongoose.Schema.Types.Mixed,
    recipientRole: { type: String, enum: ['admin', 'customer', 'all'], default: 'admin' },
    readAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model('Notification', notificationSchema);

