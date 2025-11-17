import Barber from '../models/Barber.js';
import { buildFileUrl, parseJsonOrList } from '../utils/files.js';

function normalizeSpecialties(value) {
  const parsed = parseJsonOrList(value);
  if (!parsed) return [];
  if (Array.isArray(parsed)) {
    return parsed.map((item) => String(item).trim()).filter(Boolean);
  }
  return [];
}

function normalizeAvailability(value) {
  if (!value) return undefined;
  const source = Array.isArray(value) ? value : (() => {
    const trimmed = String(value).trim();
    if (!trimmed) return undefined;
    try {
      const parsed = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed : undefined;
    } catch {
      return undefined;
    }
  })();

  if (!source) return undefined;

  return source
    .map((entry) => {
      const dayOfWeek = Number(entry.dayOfWeek);
      if (Number.isNaN(dayOfWeek)) return null;
      const slots = Array.isArray(entry.slots)
        ? entry.slots
            .map((slot) => {
              if (!slot?.start || !slot?.end) return null;
              return {
                start: String(slot.start),
                end: String(slot.end),
              };
            })
            .filter(Boolean)
        : [];
      return { dayOfWeek, slots };
    })
    .filter(Boolean);
}

function buildBarberPayload(req) {
  const payload = { ...req.body };
  payload.specialties = normalizeSpecialties(payload.specialties);
  if (payload.experienceYears !== undefined) {
    payload.experienceYears = Number(payload.experienceYears);
  }
  const availability = normalizeAvailability(payload.availability);
  if (availability) {
    payload.availability = availability;
  } else {
    delete payload.availability;
  }
  if (req.file) payload.photoUrl = buildFileUrl(req, req.file.filename);
  return payload;
}

export async function listBarbers(req, res) {
  const barbers = await Barber.find().sort({ name: 1 });
  const normalized = barbers.map((barber) => {
    const obj = barber.toObject();
    obj.availability =
      Array.isArray(obj.availability) && obj.availability.length
        ? obj.availability.map((entry) => ({
            dayOfWeek: Number(entry.dayOfWeek),
            slots: Array.isArray(entry.slots)
              ? entry.slots.map((slot) => ({
                  start: slot?.start ?? '',
                  end: slot?.end ?? '',
                }))
              : [],
          }))
        : [];
    return obj;
  });
  res.json(normalized);
}

export async function createBarber(req, res) {
  const payload = buildBarberPayload(req);
  const barber = await Barber.create(payload);
  res.status(201).json(barber);
}

export async function updateBarber(req, res) {
  const payload = buildBarberPayload(req);
  const barber = await Barber.findByIdAndUpdate(req.params.id, payload, { new: true });
  if (!barber) return res.status(404).json({ message: 'Barber not found' });
  res.json(barber);
}

export async function deleteBarber(req, res) {
  await Barber.findByIdAndDelete(req.params.id);
  res.status(204).send();
}

