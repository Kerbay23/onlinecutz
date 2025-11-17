import OpeningHour from '../models/OpeningHour.js';
import { emitHoursUpdate } from '../sockets/bookingSocket.js';

const DEFAULT_HOURS = [
  { dayOfWeek: 0, openTime: '09:00', closeTime: '17:00', closed: true },
  { dayOfWeek: 1, openTime: '09:00', closeTime: '18:00', closed: false },
  { dayOfWeek: 2, openTime: '09:00', closeTime: '18:00', closed: false },
  { dayOfWeek: 3, openTime: '09:00', closeTime: '18:00', closed: false },
  { dayOfWeek: 4, openTime: '09:00', closeTime: '20:00', closed: false },
  { dayOfWeek: 5, openTime: '09:00', closeTime: '20:00', closed: false },
  { dayOfWeek: 6, openTime: '10:00', closeTime: '16:00', closed: false },
];

export async function listOpeningHours(req, res) {
  let hours = await OpeningHour.find().sort({ dayOfWeek: 1 });
  if (hours.length < 7) {
    const existingDays = new Set(hours.map((hour) => hour.dayOfWeek));
    const missing = DEFAULT_HOURS.filter((item) => !existingDays.has(item.dayOfWeek));
    if (missing.length) {
      await OpeningHour.insertMany(missing);
    }
    hours = await OpeningHour.find().sort({ dayOfWeek: 1 });
  }
  res.json(hours);
}

export async function upsertOpeningHour(req, res) {
  const { dayOfWeek } = req.body;
  const hour = await OpeningHour.findOneAndUpdate({ dayOfWeek }, req.body, {
    upsert: true,
    new: true,
  });
  emitHoursUpdate(hour);
  res.json(hour);
}

