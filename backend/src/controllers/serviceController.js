import Service from '../models/Service.js';
import { buildFileUrl } from '../utils/files.js';

export async function listServices(req, res) {
  const services = await Service.find().sort({ createdAt: -1 });
  res.json(services);
}

export async function createService(req, res) {
  const payload = {
    ...req.body,
    price: req.body.price ? Number(req.body.price) : undefined,
    duration: req.body.duration ? Number(req.body.duration) : undefined,
  };
  if (req.file) payload.imageUrl = buildFileUrl(req, req.file.filename);
  const service = await Service.create(payload);
  res.status(201).json(service);
}

export async function updateService(req, res) {
  const payload = {
    ...req.body,
  };
  if (payload.price !== undefined) {
    if (payload.price === '' || payload.price === null) {
      delete payload.price;
    } else {
      payload.price = Number(payload.price);
    }
  }
  if (payload.duration !== undefined) {
    if (payload.duration === '' || payload.duration === null) {
      delete payload.duration;
    } else {
      payload.duration = Number(payload.duration);
    }
  }
  if (req.file) payload.imageUrl = buildFileUrl(req, req.file.filename);
  const service = await Service.findByIdAndUpdate(req.params.id, payload, { new: true });
  if (!service) return res.status(404).json({ message: 'Service not found' });
  res.json(service);
}

export async function deleteService(req, res) {
  await Service.findByIdAndDelete(req.params.id);
  res.status(204).send();
}

