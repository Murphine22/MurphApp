import {
  User,
  Account,
  Card,
  Transaction,
  AuditLog,
  Session,
  IUser,
  IAccount,
  ICard,
  ITransaction,
  IAuditLog,
  ISession,
} from './schemas';
import { connectToMongoDB } from './mongoose';

/**
 * Initialize MongoDB connection
 */
export async function initializeDatabase() {
  try {
    await connectToMongoDB();
    console.log('[Database] MongoDB initialized successfully');
  } catch (error) {
    console.error('[Database] Failed to initialize MongoDB:', error);
    throw error;
  }
}

// ============ User Operations ============
export const UserDB = {
  async create(userData: Partial<IUser>): Promise<IUser> {
    const user = new User(userData);
    return await user.save();
  },

  async findByOpenId(openId: string): Promise<IUser | null> {
    return await User.findOne({ openId });
  },

  async findByEmail(email: string): Promise<IUser | null> {
    return await User.findOne({ email });
  },

  async findById(id: string): Promise<IUser | null> {
    return await User.findById(id);
  },

  async update(id: string, updates: Partial<IUser>): Promise<IUser | null> {
    return await User.findByIdAndUpdate(id, updates, { new: true });
  },

  async upsertByOpenId(openId: string, userData: Partial<IUser>): Promise<IUser> {
    return await User.findOneAndUpdate({ openId }, userData, {
      upsert: true,
      new: true,
    });
  },
};

// ============ Account Operations ============
export const AccountDB = {
  async create(accountData: Partial<IAccount>): Promise<IAccount> {
    const account = new Account(accountData);
    return await account.save();
  },

  async findById(id: string): Promise<IAccount | null> {
    return await Account.findById(id);
  },

  async findByUserId(userId: string): Promise<IAccount[]> {
    return await Account.find({ userId });
  },

  async findByAccountNumber(accountNumber: string): Promise<IAccount | null> {
    return await Account.findOne({ accountNumber });
  },

  async update(id: string, updates: Partial<IAccount>): Promise<IAccount | null> {
    return await Account.findByIdAndUpdate(id, updates, { new: true });
  },

  async updateBalance(
    id: string,
    available: string,
    pending: string,
    reserved: string
  ): Promise<IAccount | null> {
    return await Account.findByIdAndUpdate(
      id,
      { balance: { available, pending, reserved } },
      { new: true }
    );
  },

  async delete(id: string): Promise<boolean> {
    const result = await Account.findByIdAndDelete(id);
    return !!result;
  },
};

// ============ Card Operations ============
export const CardDB = {
  async create(cardData: Partial<ICard>): Promise<ICard> {
    const card = new Card(cardData);
    return await card.save();
  },

  async findById(id: string): Promise<ICard | null> {
    return await Card.findById(id);
  },

  async findByUserId(userId: string): Promise<ICard[]> {
    return await Card.find({ userId });
  },

  async findByCardNumber(cardNumber: string): Promise<ICard | null> {
    return await Card.findOne({ cardNumber });
  },

  async update(id: string, updates: Partial<ICard>): Promise<ICard | null> {
    return await Card.findByIdAndUpdate(id, updates, { new: true });
  },

  async setDefault(userId: string, cardId: string): Promise<void> {
    await Card.updateMany({ userId }, { isDefault: false });
    await Card.findByIdAndUpdate(cardId, { isDefault: true });
  },

  async delete(id: string): Promise<boolean> {
    const result = await Card.findByIdAndDelete(id);
    return !!result;
  },
};

// ============ Transaction Operations ============
export const TransactionDB = {
  async create(transactionData: Partial<ITransaction>): Promise<ITransaction> {
    const transaction = new Transaction(transactionData);
    return await transaction.save();
  },

  async findById(id: string): Promise<ITransaction | null> {
    return await Transaction.findById(id);
  },

  async findByUserId(userId: string, limit = 50, offset = 0): Promise<ITransaction[]> {
    return await Transaction.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(offset);
  },

  async findByStatus(status: string): Promise<ITransaction[]> {
    return await Transaction.find({ status }).sort({ createdAt: -1 });
  },

  async update(id: string, updates: Partial<ITransaction>): Promise<ITransaction | null> {
    return await Transaction.findByIdAndUpdate(id, updates, { new: true });
  },

  async findByHash(hash: string): Promise<ITransaction | null> {
    return await Transaction.findOne({ transactionHash: hash });
  },

  async getStats(userId: string, days = 30): Promise<any> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return await Transaction.aggregate([
      {
        $match: {
          userId,
          createdAt: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: { $toDecimal: '$amount' } },
          count: { $sum: 1 },
        },
      },
    ]);
  },
};

// ============ Audit Log Operations ============
export const AuditLogDB = {
  async create(logData: Partial<IAuditLog>): Promise<IAuditLog> {
    const log = new AuditLog(logData);
    return await log.save();
  },

  async findByUserId(userId: string, limit = 100): Promise<IAuditLog[]> {
    return await AuditLog.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit);
  },

  async findByAction(action: string): Promise<IAuditLog[]> {
    return await AuditLog.find({ action }).sort({ createdAt: -1 });
  },

  async findByEntity(entity: string, entityId: string): Promise<IAuditLog[]> {
    return await AuditLog.find({ entity, entityId }).sort({ createdAt: -1 });
  },
};

// ============ Session Operations ============
export const SessionDB = {
  async create(sessionData: Partial<ISession>): Promise<ISession> {
    const session = new Session(sessionData);
    return await session.save();
  },

  async findByToken(token: string): Promise<ISession | null> {
    return await Session.findOne({ token, isActive: true });
  },

  async findByUserId(userId: string): Promise<ISession[]> {
    return await Session.find({ userId, isActive: true });
  },

  async update(id: string, updates: Partial<ISession>): Promise<ISession | null> {
    return await Session.findByIdAndUpdate(id, updates, { new: true });
  },

  async revoke(id: string): Promise<void> {
    await Session.findByIdAndUpdate(id, { isActive: false });
  },

  async revokeAllByUserId(userId: string): Promise<void> {
    await Session.updateMany({ userId }, { isActive: false });
  },

  async deleteExpired(): Promise<void> {
    await Session.deleteMany({ expiresAt: { $lt: new Date() } });
  },
};
