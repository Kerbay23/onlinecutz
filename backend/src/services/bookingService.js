import Appointment from '../models/Appointment.js';
import Barber from '../models/Barber.js';
import Service from '../models/Service.js';

export async function isSlotAvailable({ barberId, startTime, endTime, appointmentId }) {
  const overlapping = await Appointment.findOne({
    barber: barberId,
    _id: { $ne: appointmentId },
    status: { $in: ['booked', 'rescheduled'] },
    $or: [
      { startTime: { $lt: endTime, $gte: startTime } },
      { endTime: { $gt: startTime, $lte: endTime } },
      {
        startTime: { $lte: startTime },
        endTime: { $gte: endTime },
      },
    ],
  });
  return !overlapping;
}

export async function calculateEndTime(serviceId, startTime) {
  const service = await Service.findById(serviceId);
  if (!service) throw new Error('Service not found');
  const end = new Date(startTime);
  end.setMinutes(end.getMinutes() + service.duration);
  return end;
}

export async function ensureBarberActive(barberId) {
  const barber = await Barber.findById(barberId);
  if (!barber || !barber.isActive) {
    throw new Error('Barber not available');
  }
  return barber;
}

