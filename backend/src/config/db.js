import mongoose from 'mongoose';
import { MONGO_URI } from './env.js';

const connectionState = {
  isConnected: false,
};

export async function connectDB() {
  if (connectionState.isConnected) return;

  try {
    const conn = await mongoose.connect(MONGO_URI, {
      autoIndex: true,
    });
    connectionState.isConnected = conn.connections[0].readyState === 1;
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error', err);
    process.exit(1);
  }
}

export async function disconnectDB() {
  if (!connectionState.isConnected) return;
  await mongoose.disconnect();
  connectionState.isConnected = false;
}

