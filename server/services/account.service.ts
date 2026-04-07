import { AccountDB } from '../db/mongodb';
import type { IAccount } from '../db/schemas';
import { nanoid } from 'nanoid';

/**
 * Account service - manages user bank accounts
 */
export class AccountService {
  /**
   * Create a new account for a user
   */
  static async createAccount(userData: {
    userId: string;
    accountType: 'checking' | 'savings' | 'money_market' | 'investment';
    currency?: string;
    accountName?: string;
  }): Promise<IAccount> {
    const accountNumber = `ACC-${nanoid(12)}`;

    return await AccountDB.create({
      userId: userData.userId,
      accountNumber,
      accountType: userData.accountType,
      currency: userData.currency || 'USD',
      accountName: userData.accountName || `${userData.accountType} Account`,
      balance: {
        available: '0.00',
        pending: '0.00',
        reserved: '0.00',
      },
      status: 'active',
    });
  }

  /**
   * Get all accounts for a user
   */
  static async getUserAccounts(userId: string): Promise<IAccount[]> {
    return await AccountDB.findByUserId(userId);
  }

  /**
   * Get a specific account
   */
  static async getAccount(accountId: string): Promise<IAccount | null> {
    return await AccountDB.findById(accountId);
  }

  /**
   * Update account balance
   */
  static async updateBalance(
    accountId: string,
    availableBalance: string,
    pendingBalance?: string,
    reservedBalance?: string
  ): Promise<void> {
    await AccountDB.updateBalance(
      accountId,
      availableBalance,
      pendingBalance || '0.00',
      reservedBalance || '0.00'
    );
  }

  /**
   * Close an account
   */
  static async closeAccount(accountId: string): Promise<void> {
    await AccountDB.update(accountId, {
      status: 'closed',
    });
  }

  /**
   * Freeze an account
   */
  static async freezeAccount(accountId: string): Promise<void> {
    await AccountDB.update(accountId, {
      status: 'frozen',
    });
  }

  /**
   * Unfreeze an account
   */
  static async unfreezeAccount(accountId: string): Promise<void> {
    await AccountDB.update(accountId, {
      status: 'active',
    });
  }

  /**
   * Get account by account number
   */
  static async getAccountByNumber(accountNumber: string): Promise<IAccount | null> {
    return await AccountDB.findByAccountNumber(accountNumber);
  }
}
