import mongoose from 'mongoose';

const overrideSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    openTime: String,
    closeTime: String,
    closed: { type: Boolean, default: false },
  },
  { _id: false }
);

const openingHourSchema = new mongoose.Schema(
  {
    dayOfWeek: { type: Number, min: 0, max: 6, required: true },
    openTime: { type: String, required: true }, // HH:mm
    closeTime: { type: String, required: true },
    closed: { type: Boolean, default: false },
    overrides: [overrideSchema],
  },
  { timestamps: true }
);

export default mongoose.model('OpeningHour', openingHourSchema);

