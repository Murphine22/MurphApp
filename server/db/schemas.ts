import mongoose, { Schema, Document } from 'mongoose';

// ============ User Schema ============
export interface IUser extends Document {
  _id: any;
  openId: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  passwordHash?: string;
  dateOfBirth?: Date;
  nationality?: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  kycVerificationLevel: 'level1' | 'level2' | 'level3';
  addressStreet?: string;
  addressCity?: string;
  addressState?: string;
  addressPostalCode?: string;
  addressCountry?: string;
  addressVerified: boolean;
  language: string;
  timezone: string;
  theme: 'light' | 'dark';
  status: 'active' | 'suspended' | 'closed';
  role: 'user' | 'admin';
  loginMethod?: string;
  lastSignedIn: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    openId: { type: String, required: true, unique: true, index: true },
    firstName: { type: String },
    lastName: { type: String },
    email: { type: String, unique: true, sparse: true },
    phoneNumber: { type: String },
    dateOfBirth: { type: Date },
    nationality: { type: String },
    kycStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
    },
    kycVerificationLevel: {
      type: String,
      enum: ['level1', 'level2', 'level3'],
      default: 'level1',
    },
    addressStreet: { type: String },
    addressCity: { type: String },
    addressState: { type: String },
    addressPostalCode: { type: String },
    addressCountry: { type: String },
    addressVerified: { type: Boolean, default: false },
    language: { type: String, default: 'en' },
    timezone: { type: String, default: 'UTC' },
    theme: { type: String, enum: ['light', 'dark'], default: 'light' },
    status: {
      type: String,
      enum: ['active', 'suspended', 'closed'],
      default: 'active',
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    passwordHash: { type: String },
    loginMethod: { type: String },
    lastSignedIn: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// ============ Account Schema ============
export interface IAccount extends Document {
  userId: string;
  accountType: 'checking' | 'savings' | 'money_market' | 'investment';
  accountNumber: string;
  balance: {
    available: string;
    pending: string;
    reserved: string;
  };
  currency: string;
  status: 'active' | 'frozen' | 'closed';
  accountName?: string;
  createdAt: Date;
  updatedAt: Date;
}

const accountSchema = new Schema<IAccount>(
  {
    userId: { type: String, required: true, index: true },
    accountType: {
      type: String,
      enum: ['checking', 'savings', 'money_market', 'investment'],
      required: true,
    },
    accountNumber: { type: String, required: true, unique: true },
    balance: {
      available: { type: String, default: '0.00' },
      pending: { type: String, default: '0.00' },
      reserved: { type: String, default: '0.00' },
    },
    currency: { type: String, default: 'USD' },
    status: {
      type: String,
      enum: ['active', 'frozen', 'closed'],
      default: 'active',
    },
    accountName: { type: String },
  },
  { timestamps: true }
);

// ============ Card Schema ============
export interface ICard extends Document {
  userId: string;
  cardholderName: string;
  cardNumber: string;
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  cvv?: string;
  brand: 'visa' | 'mastercard' | 'amex' | 'discover';
  status: 'active' | 'blocked' | 'expired';
  isDefault: boolean;
  cardToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

const cardSchema = new Schema<ICard>(
  {
    userId: { type: String, required: true, index: true },
    cardholderName: { type: String, required: true },
    cardNumber: { type: String, required: true },
    last4: { type: String, required: true },
    expiryMonth: { type: Number, required: true },
    expiryYear: { type: Number, required: true },
    cvv: { type: String },
    brand: {
      type: String,
      enum: ['visa', 'mastercard', 'amex', 'discover'],
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'blocked', 'expired'],
      default: 'active',
    },
    isDefault: { type: Boolean, default: false },
    cardToken: { type: String },
  },
  { timestamps: true }
);

// ============ Transaction Schema ============
export interface ITransaction extends Document {
  userId: string;
  fromAccountId?: string;
  toAccountId?: string;
  type: 'transfer' | 'deposit' | 'withdrawal' | 'payment' | 'refund';
  amount: string;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'reversed';
  description?: string;
  fee: string;
  recipientName?: string;
  recipientEmail?: string;
  transactionHash?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const transactionSchema = new Schema<ITransaction>(
  {
    userId: { type: String, required: true, index: true },
    fromAccountId: { type: String },
    toAccountId: { type: String },
    type: {
      type: String,
      enum: ['transfer', 'deposit', 'withdrawal', 'payment', 'refund'],
      required: true,
    },
    amount: { type: String, required: true },
    currency: { type: String, default: 'USD' },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'reversed'],
      default: 'pending',
    },
    description: { type: String },
    fee: { type: String, default: '0.00' },
    recipientName: { type: String },
    recipientEmail: { type: String },
    transactionHash: { type: String, unique: true, sparse: true },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

// ============ Audit Log Schema ============
export interface IAuditLog extends Document {
  userId: string;
  action: string;
  entity: string;
  entityId: string;
  changesBefore?: Record<string, any>;
  changesAfter?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  status: 'success' | 'failure';
  createdAt: Date;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    userId: { type: String, required: true, index: true },
    action: { type: String, required: true, index: true },
    entity: { type: String, required: true },
    entityId: { type: String, required: true },
    changesBefore: { type: Schema.Types.Mixed },
    changesAfter: { type: Schema.Types.Mixed },
    ipAddress: { type: String },
    userAgent: { type: String },
    status: {
      type: String,
      enum: ['success', 'failure'],
      default: 'success',
    },
  },
  { timestamps: true }
);

// ============ Session Schema ============
export interface ISession extends Document {
  userId: string;
  token: string;
  expiresAt: Date;
  ipAddress?: string;
  userAgent?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const sessionSchema = new Schema<ISession>(
  {
    userId: { type: String, required: true, index: true },
    token: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true, index: true },
    ipAddress: { type: String },
    userAgent: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Create indexes for performance
userSchema.index({ email: 1, openId: 1 });
accountSchema.index({ userId: 1, status: 1 });
cardSchema.index({ userId: 1, isDefault: 1 });
transactionSchema.index({ userId: 1, createdAt: -1 });
transactionSchema.index({ status: 1, createdAt: -1 });
auditLogSchema.index({ userId: 1, createdAt: -1 });
sessionSchema.index({ userId: 1, isActive: 1 });

// Export models
export const User = mongoose.model<IUser>('User', userSchema);
export const Account = mongoose.model<IAccount>('Account', accountSchema);
export const Card = mongoose.model<ICard>('Card', cardSchema);
export const Transaction = mongoose.model<ITransaction>('Transaction', transactionSchema);
export const AuditLog = mongoose.model<IAuditLog>('AuditLog', auditLogSchema);
export const Session = mongoose.model<ISession>('Session', sessionSchema);
