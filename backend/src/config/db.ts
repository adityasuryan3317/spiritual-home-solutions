import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

export async function connectDB(): Promise<void> {
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(env.MONGODB_URI, {
      tls: true,
      tlsAllowInvalidCertificates: env.NODE_ENV === 'development',
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000
    });
    logger.info('✅ MongoDB connected successfully to ' + mongoose.connection.name);
  } catch (error) {
    logger.error('❌ Failed to connect to MongoDB:', error);
    process.exit(1);
  }
}

export async function disconnectDB(): Promise<void> {
  try {
    await mongoose.disconnect();
    logger.info('MongoDB disconnected gracefully.');
  } catch (error) {
    logger.error('Error while disconnecting MongoDB:', error);
  }
}
