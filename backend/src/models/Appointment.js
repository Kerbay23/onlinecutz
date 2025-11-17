import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    barber: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Barber',
      required: true,
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    status: {
      type: String,
      enum: ['booked', 'rescheduled', 'cancelled', 'completed'],
      default: 'booked',
    },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    notes: String,
    rescheduledFrom: Date,
  },
  { timestamps: true }
);

export default mongoose.model('Appointment', appointmentSchema);

