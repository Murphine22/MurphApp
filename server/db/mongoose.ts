import mongoose, { Connection } from 'mongoose';
import { ENV } from '../_core/env';

let cachedConnection: Connection | null = null;

/**
 * Connect to MongoDB using Mongoose
 * Implements connection pooling and caching for performance
 */
export async function connectToMongoDB(): Promise<Connection> {
  // Return cached connection if available
  if (cachedConnection && cachedConnection.readyState === 1) {
    console.log('[MongoDB] Using cached connection');
    return cachedConnection;
  }

  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/murphapp';

    console.log('[MongoDB] Connecting to:', mongoUri.replace(/\/\/.*:.*@/, '//***:***@'));

    const connection = await mongoose.connect(mongoUri, {
      maxPoolSize: 10,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      w: 'majority',
    });

    cachedConnection = connection.connection;

    console.log('[MongoDB] Connected successfully');

    // Handle connection events
    connection.connection.on('error', (err) => {
      console.error('[MongoDB] Connection error:', err);
    });

    connection.connection.on('disconnected', () => {
      console.warn('[MongoDB] Disconnected');
      cachedConnection = null;
    });

    return connection.connection;
  } catch (error) {
    console.error('[MongoDB] Connection failed:', error);
    throw error;
  }
}

/**
 * Disconnect from MongoDB
 */
export async function disconnectFromMongoDB(): Promise<void> {
  if (cachedConnection) {
    await mongoose.disconnect();
    cachedConnection = null;
    console.log('[MongoDB] Disconnected');
  }
}

/**
 * Get the current MongoDB connection
 */
export function getMongoDBConnection(): Connection | null {
  return cachedConnection;
}

/**
 * Check if MongoDB is connected
 */
export function isMongoDBConnected(): boolean {
  return cachedConnection?.readyState === 1;
}
