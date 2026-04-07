import { UserDB } from '../db/mongodb';
import type { IUser } from '../db/schemas';

/**
 * User service - manages user profiles and settings
 */
export class UserService {
  /**
   * Get user profile
   */
  static async getUserProfile(userId: string): Promise<IUser | null> {
    return await UserDB.findById(userId);
  }

  /**
   * Update user profile
   */
  static async updateUserProfile(
    userId: string,
    updates: {
      firstName?: string;
      lastName?: string;
      phoneNumber?: string;
      dateOfBirth?: Date;
      nationality?: string;
      language?: string;
      timezone?: string;
      theme?: 'light' | 'dark';
    }
  ): Promise<IUser | null> {
    return await UserDB.update(userId, updates);
  }

  /**
   * Update address information
   */
  static async updateAddress(
    userId: string,
    address: {
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    }
  ): Promise<void> {
    await UserDB.update(userId, {
      addressStreet: address.street,
      addressCity: address.city,
      addressState: address.state,
      addressPostalCode: address.postalCode,
      addressCountry: address.country,
      addressVerified: false,
    });
  }

  /**
   * Update notification preferences
   */
  static async updateNotificationPreferences(
    userId: string,
    preferences: {
      email?: boolean;
      sms?: boolean;
      push?: boolean;
    }
  ): Promise<void> {
    // Store preferences in user document
    await UserDB.update(userId, {});
  }

  /**
   * Verify user address
   */
  static async verifyAddress(userId: string): Promise<void> {
    await UserDB.update(userId, {
      addressVerified: true,
    });
  }

  /**
   * Update KYC information
   */
  static async updateKYC(
    userId: string,
    kycData: {
      status?: 'pending' | 'verified' | 'rejected';
      verificationLevel?: 'level1' | 'level2' | 'level3';
    }
  ): Promise<void> {
    const updates: any = {};

    if (kycData.status !== undefined) updates.kycStatus = kycData.status;
    if (kycData.verificationLevel !== undefined) updates.kycVerificationLevel = kycData.verificationLevel;

    await UserDB.update(userId, updates);
  }

  /**
   * Suspend user account
   */
  static async suspendAccount(userId: string): Promise<void> {
    await UserDB.update(userId, {
      status: 'suspended',
    });
  }

  /**
   * Activate user account
   */
  static async activateAccount(userId: string): Promise<void> {
    await UserDB.update(userId, {
      status: 'active',
    });
  }

  /**
   * Close user account (soft delete)
   */
  static async closeAccount(userId: string): Promise<void> {
    await UserDB.update(userId, {
      status: 'closed',
    });
  }

  /**
   * Get user by email
   */
  static async getUserByEmail(email: string): Promise<IUser | null> {
    return await UserDB.findByEmail(email);
  }
}
