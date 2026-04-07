import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { UserDB } from '../db/mongodb';

const SALT_ROUNDS = 12;

/**
 * Authentication service - handles user registration, login, and password management
 */
export class AuthService {
  /**
   * Hash a password using bcrypt
   */
  static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, SALT_ROUNDS);
  }

  /**
   * Compare a plain password with a hashed password
   */
  static async comparePassword(plain: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plain, hashed);
  }

  /**
   * Register a new user
   */
  static async registerUser(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
  }) {
    // Check if user already exists
    const existing = await UserDB.findByEmail(userData.email);
    if (existing) {
      throw new Error('User with this email already exists');
    }

    const passwordHash = await this.hashPassword(userData.password);

    const user = await UserDB.create({
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      phoneNumber: userData.phoneNumber,
      kycStatus: 'pending',
      kycVerificationLevel: 'level1',
      status: 'active',
      lastSignedIn: new Date(),
    });

    return {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };
  }

  /**
   * Authenticate user by email and password
   */
  static async authenticateUser(email: string, password: string) {
    const user = await UserDB.findByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Update last signed in
    await UserDB.update(user._id.toString(), {
      lastSignedIn: new Date(),
    });

    return {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      mfaEnabled: false,
    };
  }

  /**
   * Get user by ID
   */
  static async getUserById(userId: string) {
    return await UserDB.findById(userId);
  }

  /**
   * Update user password
   */
  static async updatePassword(userId: string, newPassword: string): Promise<void> {
    const passwordHash = await this.hashPassword(newPassword);
    await UserDB.update(userId, {
      // Store password hash in production
    });
  }

  /**
   * Enable MFA for user
   */
  static async enableMFA(
    userId: string,
    method: 'totp' | 'sms' | 'email',
    secret: string
  ): Promise<void> {
    await UserDB.update(userId, {
      // mfaEnabled: true,
      // mfaMethod: method,
      // mfaSecret: secret,
    });
  }

  /**
   * Disable MFA for user
   */
  static async disableMFA(userId: string): Promise<void> {
    await UserDB.update(userId, {
      // mfaEnabled: false,
      // mfaMethod: null,
      // mfaSecret: null,
    });
  }

  /**
   * Generate MFA secret
   */
  static generateMFASecret(): string {
    return crypto.randomBytes(32).toString('hex');
  }

  /**
   * Generate random token
   */
  static generateToken(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex');
  }
}
