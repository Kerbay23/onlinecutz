let adminNamespace;

export function initAdminSocket(io) {
  adminNamespace = io.of('/admin');
  adminNamespace.use((socket, next) => {
    // TODO: add auth if needed
    next();
  });

  adminNamespace.on('connection', (socket) => {
    console.log('Admin connected', socket.id);
    socket.on('disconnect', () => console.log('Admin disconnected', socket.id));
  });
}

export function emitAdminNotification(notification) {
  if (!adminNamespace) return;
  adminNamespace.emit('notification', notification);
}

