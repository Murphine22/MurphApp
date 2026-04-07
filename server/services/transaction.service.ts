import { TransactionDB, AccountDB } from '../db/mongodb';
import type { ITransaction } from '../db/schemas';
import { nanoid } from 'nanoid';

/**
 * Transaction service - manages financial transactions
 */
export class TransactionService {
  /**
   * Create a new transaction
   */
  static async createTransaction(transactionData: {
    userId: string;
    fromAccountId?: string;
    toAccountId?: string;
    type: 'transfer' | 'payment' | 'deposit' | 'withdrawal' | 'refund';
    amount: string;
    currency?: string;
    description?: string;
    fee?: string;
    recipientName?: string;
    recipientEmail?: string;
  }): Promise<ITransaction> {
    const transactionHash = `TXN-${nanoid(16)}`;

    return await TransactionDB.create({
      userId: transactionData.userId,
      fromAccountId: transactionData.fromAccountId,
      toAccountId: transactionData.toAccountId,
      type: transactionData.type,
      amount: transactionData.amount,
      currency: transactionData.currency || 'USD',
      description: transactionData.description,
      status: 'pending',
      fee: transactionData.fee || '0.00',
      recipientName: transactionData.recipientName,
      recipientEmail: transactionData.recipientEmail,
      transactionHash,
    });
  }

  /**
   * Get transaction by ID
   */
  static async getTransaction(transactionId: string): Promise<ITransaction | null> {
    return await TransactionDB.findById(transactionId);
  }

  /**
   * Get user transactions
   */
  static async getUserTransactions(userId: string, limit = 50, offset = 0): Promise<ITransaction[]> {
    return await TransactionDB.findByUserId(userId, limit, offset);
  }

  /**
   * Get transaction by hash
   */
  static async getTransactionByHash(hash: string): Promise<ITransaction | null> {
    return await TransactionDB.findByHash(hash);
  }

  /**
   * Update transaction status
   */
  static async updateTransactionStatus(
    transactionId: string,
    status: 'pending' | 'completed' | 'failed' | 'reversed'
  ): Promise<ITransaction | null> {
    return await TransactionDB.update(transactionId, {
      status,
    });
  }

  /**
   * Complete transaction
   */
  static async completeTransaction(transactionId: string): Promise<ITransaction | null> {
    return await TransactionDB.update(transactionId, {
      status: 'completed',
    });
  }

  /**
   * Fail transaction
   */
  static async failTransaction(transactionId: string): Promise<ITransaction | null> {
    return await TransactionDB.update(transactionId, {
      status: 'failed',
    });
  }

  /**
   * Reverse transaction
   */
  static async reverseTransaction(transactionId: string): Promise<ITransaction | null> {
    return await TransactionDB.update(transactionId, {
      status: 'reversed',
    });
  }

  /**
   * Get transaction statistics
   */
  static async getTransactionStats(userId: string, days = 30): Promise<any> {
    return await TransactionDB.getStats(userId, days);
  }
}
