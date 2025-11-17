import mongoose from 'mongoose';

const availabilitySchema = new mongoose.Schema(
  {
    dayOfWeek: { type: Number, min: 0, max: 6, required: true },
    slots: [
      {
        start: { type: String, required: true }, // HH:mm
        end: { type: String, required: true },
      },
    ],
  },
  { _id: false }
);

const barberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialties: [{ type: String }],
    experienceYears: { type: Number, default: 0 },
    bio: String,
    photoUrl: String,
    availability: [availabilitySchema],
    rating: { type: Number, min: 0, max: 5, default: 5 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Barber', barberSchema);

