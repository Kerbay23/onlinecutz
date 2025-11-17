let bookingNamespace;

export function initBookingSocket(io) {
  bookingNamespace = io.of('/booking');
  bookingNamespace.on('connection', (socket) => {
    console.log('Booking client connected', socket.id);
    socket.on('disconnect', () => console.log('Booking client disconnected', socket.id));
  });
}

export function emitSlotUpdate(payload) {
  bookingNamespace?.emit('slot:update', payload);
}

export function emitHoursUpdate(payload) {
  bookingNamespace?.emit('hours:update', payload);
}

