import { connectToMongoDB, isMongoDBConnected } from './db/mongoose';
import { UserDB, AccountDB, CardDB, TransactionDB, AuditLogDB, SessionDB } from './db/mongodb';
import { User } from './db/schemas';
import { ENV } from './_core/env';

// Initialize database connection on startup
export async function initializeDatabase() {
  try {
    await connectToMongoDB();
    console.log('[Database] MongoDB initialized successfully');
  } catch (error) {
    console.error('[Database] Failed to initialize MongoDB:', error);
    throw error;
  }
}

/**
 * Upsert user by openId (OAuth integration)
 */
export async function upsertUser(userData: {
  openId: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  lastSignedIn?: Date;
  role?: 'user' | 'admin';
}): Promise<void> {
  if (!userData.openId) {
    throw new Error('User openId is required for upsert');
  }

  if (!isMongoDBConnected()) {
    console.warn('[Database] Cannot upsert user: MongoDB not connected');
    return;
  }

  try {
    const updates: any = {
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      phoneNumber: userData.phoneNumber,
      lastSignedIn: userData.lastSignedIn || new Date(),
    };

    // Set role - owner gets admin role
    if (userData.openId === ENV.ownerOpenId) {
      updates.role = 'admin';
    } else if (userData.role) {
      updates.role = userData.role;
    }

    // Upsert user
    const user = await User.findOneAndUpdate(
      { openId: userData.openId },
      updates,
      { upsert: true, new: true }
    );

    console.log('[Database] User upserted:', user._id);
  } catch (error) {
    console.error('[Database] Failed to upsert user:', error);
    throw error;
  }
}

/**
 * Get user by openId
 */
export async function getUserByOpenId(openId: string) {
  if (!isMongoDBConnected()) {
    console.warn('[Database] Cannot get user: MongoDB not connected');
    return undefined;
  }

  try {
    const user = await User.findOne({ openId });
    return user ? user.toObject() : undefined;
  } catch (error) {
    console.error('[Database] Failed to get user by openId:', error);
    return undefined;
  }
}

/**
 * Get user by ID
 */
export async function getUserById(id: string) {
  if (!isMongoDBConnected()) {
    console.warn('[Database] Cannot get user: MongoDB not connected');
    return undefined;
  }

  try {
    const user = await User.findById(id);
    return user ? user.toObject() : undefined;
  } catch (error) {
    console.error('[Database] Failed to get user by ID:', error);
    return undefined;
  }
}

// Export database modules for use in services and routers
export { UserDB, AccountDB, CardDB, TransactionDB, AuditLogDB, SessionDB };
export { User, Account, Card, Transaction, AuditLog, Session } from './db/schemas';
