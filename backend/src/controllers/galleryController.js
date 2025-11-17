import GalleryItem from '../models/GalleryItem.js';
import { buildFileUrl, parseJsonOrList } from '../utils/files.js';

function normalizeTags(value) {
  const parsed = parseJsonOrList(value);
  if (!parsed) return undefined;
  if (Array.isArray(parsed)) {
    return parsed.map((tag) => String(tag).trim()).filter(Boolean);
  }
  return undefined;
}

export async function listGallery(req, res) {
  const items = await GalleryItem.find().populate('barber', 'name specialties');
  res.json(items);
}

export async function createGalleryItem(req, res) {
  if (!req.file) return res.status(400).json({ message: 'Image required' });

  const payload = {
    ...req.body,
    imageUrl: buildFileUrl(req, req.file.filename),
  };
  const tags = normalizeTags(req.body.tags);
  if (tags) payload.tags = tags;

  const item = await GalleryItem.create(payload);

  res.status(201).json(item);
}

export async function updateGalleryItem(req, res) {
  const payload = { ...req.body };
  if (req.file) payload.imageUrl = buildFileUrl(req, req.file.filename);
  const tags = normalizeTags(req.body.tags);
  if (tags) payload.tags = tags;
  const item = await GalleryItem.findByIdAndUpdate(req.params.id, payload, { new: true });
  if (!item) return res.status(404).json({ message: 'Gallery item not found' });
  res.json(item);
}

export async function deleteGalleryItem(req, res) {
  await GalleryItem.findByIdAndDelete(req.params.id);
  res.status(204).send();
}

