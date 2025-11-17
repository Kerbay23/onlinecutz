import mongoose from 'mongoose';

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    imageUrl: { type: String, required: true },
    tags: [String],
    barber: { type: mongoose.Schema.Types.ObjectId, ref: 'Barber' },
  },
  { timestamps: true }
);

export default mongoose.model('GalleryItem', galleryItemSchema);

