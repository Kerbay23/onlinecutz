import { initAdminSocket } from './adminSocket.js';
import { initBookingSocket } from './bookingSocket.js';

export function initSockets(io) {
  initAdminSocket(io);
  initBookingSocket(io);
}

