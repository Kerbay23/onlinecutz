import Appointment from '../models/Appointment.js';
import Service from '../models/Service.js';
import { createNotification } from '../services/notificationService.js';
import {
  isSlotAvailable,
  calculateEndTime,
  ensureBarberActive,
} from '../services/bookingService.js';
import { emitSlotUpdate } from '../sockets/bookingSocket.js';

const RESCHEDULE_WINDOW_HOURS = 24;

export async function listAppointments(req, res) {
  const filter = req.user.role === 'admin' ? {} : { user: req.user.id };
  const appointments = await Appointment.find(filter)
    .populate('service')
    .populate('barber', 'name specialties')
    .populate('user', 'name email');
  res.json(appointments);
}

export async function createAppointment(req, res) {
  const { serviceId, barberId, startTime, notes } = req.body;
  await ensureBarberActive(barberId);
  const start = new Date(startTime);
  const end = await calculateEndTime(serviceId, start);

  const available = await isSlotAvailable({ barberId, startTime: start, endTime: end });
  if (!available) return res.status(409).json({ message: 'Slot unavailable' });

  const appointment = await Appointment.create({
    user: req.user.id,
    service: serviceId,
    barber: barberId,
    startTime: start,
    endTime: end,
    notes,
  });

  emitSlotUpdate({ barberId, startTime: start, endTime: end, status: 'booked' });
  await createNotification({
    type: 'booking',
    message: 'New appointment booked',
    payload: appointment,
  });

  res.status(201).json(appointment);
}

export async function updateAppointment(req, res) {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
  if (req.user.role !== 'admin' && appointment.user.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { startTime } = req.body;
  const newStart = new Date(startTime);
  const hoursDiff = (appointment.startTime - new Date()) / (1000 * 60 * 60);
  if (hoursDiff < RESCHEDULE_WINDOW_HOURS && req.user.role !== 'admin') {
    return res.status(400).json({ message: 'Must reschedule 24h before' });
  }

  const end = await calculateEndTime(appointment.service, newStart);
  const available = await isSlotAvailable({
    barberId: appointment.barber,
    startTime: newStart,
    endTime: end,
    appointmentId: appointment.id,
  });
  if (!available) return res.status(409).json({ message: 'Slot unavailable' });

  appointment.startTime = newStart;
  appointment.endTime = end;
  appointment.status = 'rescheduled';
  appointment.rescheduledFrom = new Date();
  await appointment.save();

  emitSlotUpdate({
    barberId: appointment.barber,
    startTime: newStart,
    endTime: end,
    status: 'rescheduled',
  });
  await createNotification({
    type: 'reschedule',
    message: 'Appointment rescheduled',
    payload: appointment,
  });

  res.json(appointment);
}

export async function cancelAppointment(req, res) {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
  if (req.user.role !== 'admin' && appointment.user.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  appointment.status = 'cancelled';
  await appointment.save();

  emitSlotUpdate({
    barberId: appointment.barber,
    startTime: appointment.startTime,
    endTime: appointment.endTime,
    status: 'cancelled',
  });
  await createNotification({
    type: 'cancel',
    message: 'Appointment cancelled',
    payload: appointment,
  });

  res.json(appointment);
}

