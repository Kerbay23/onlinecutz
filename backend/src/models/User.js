import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const preferenceSchema = new mongoose.Schema(
  {
    hairType: String,
    styleKeywords: [String],
    notes: String,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    phone: String,
    role: { type: String, enum: ['admin', 'customer'], default: 'customer' },
    preferences: preferenceSchema,
    avatarUrl: String,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

export default mongoose.model('User', userSchema);

