export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  address?: Address;
  kycStatus: 'pending' | 'verified' | 'rejected';
  role: 'user' | 'admin';
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  twoFactorEnabled: boolean;
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

export interface UserPreferences {
  language: string;
  currency: string;
  timezone: string;
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
}

export interface Account {
  id: string;
  userId: string;
  accountNumber: string;
  accountType: 'checking' | 'savings' | 'investment' | 'credit';
  accountName: string;
  balance: number;
  availableBalance: number;
  currency: string;
  status: 'active' | 'inactive' | 'frozen' | 'closed';
  bankName: string;
  routingNumber: string;
  isPrimary: boolean;
  overdraftLimit: number;
  interestRate: number;
  monthlyFee: number;
  lastTransactionDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  accountId: string;
  transactionId: string;
  type: 'debit' | 'credit' | 'transfer';
  amount: number;
  currency: string;
  description: string;
  category: TransactionCategory;
  subcategory?: string;
  merchant?: Merchant;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  date: string;
  balance: number;
  runningBalance: number;
  tags: string[];
  attachments: string[];
  notes?: string;
  isRecurring: boolean;
  recurringDetails?: RecurringDetails;
  createdAt: string;
  updatedAt: string;
}

export type TransactionCategory = 
  | 'food' 
  | 'transport' 
  | 'shopping' 
  | 'entertainment' 
  | 'bills'
  | 'healthcare' 
  | 'education' 
  | 'salary' 
  | 'investment' 
  | 'transfer'
  | 'loan' 
  | 'insurance' 
  | 'tax' 
  | 'other';

export interface Merchant {
  name: string;
  category: string;
  location?: Address;
}

export interface RecurringDetails {
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  nextDate: string;
  endDate?: string;
}

export interface Card {
  id: string;
  userId: string;
  accountId: string;
  cardNumber: string;
  cardType: 'debit' | 'credit';
  cardBrand: 'visa' | 'mastercard' | 'amex' | 'discover';
  lastFourDigits: string;
  expirationMonth: number;
  expirationYear: number;
  cardholderName: string;
  status: 'active' | 'inactive' | 'frozen' | 'expired' | 'cancelled';
  isVirtual: boolean;
  dailyLimit: number;
  monthlyLimit: number;
  contactlessEnabled: boolean;
  onlineEnabled: boolean;
  internationalEnabled: boolean;
  issuedAt: string;
  expiresAt: string;
  lastUsed?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Budget {
  id: string;
  userId: string;
  name: string;
  description?: string;
  period: 'weekly' | 'monthly' | 'yearly';
  startDate: string;
  endDate: string;
  totalBudget: number;
  spent: number;
  remaining: number;
  categories: BudgetCategory[];
  alerts: BudgetAlerts;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BudgetCategory {
  category: TransactionCategory;
  budgetedAmount: number;
  spent: number;
  remaining: number;
}

export interface BudgetAlerts {
  enabled: boolean;
  threshold: number;
}

export interface Investment {
  id: string;
  userId: string;
  portfolioId?: string;
  investmentType: 'stock' | 'bond' | 'etf' | 'mutual_fund' | 'crypto' | 'real_estate' | 'commodity';
  symbol: string;
  name: string;
  quantity: number;
  averageCost: number;
  currentPrice: number;
  totalValue: number;
  totalCost: number;
  unrealizedGainLoss: number;
  unrealizedGainLossPercent: number;
  currency: string;
  exchange?: string;
  sector?: string;
  dividendYield: number;
  lastDividend?: string;
  status: 'active' | 'sold' | 'inactive';
  purchaseDate: string;
  sellDate?: string;
  sellPrice?: number;
  realizedGainLoss?: number;
  transactions: InvestmentTransaction[];
  watchlist: boolean;
  alerts?: InvestmentAlerts;
  createdAt: string;
  updatedAt: string;
}

export interface InvestmentTransaction {
  type: 'buy' | 'sell' | 'dividend';
  quantity: number;
  price: number;
  amount: number;
  date: string;
  fees: number;
}

export interface InvestmentAlerts {
  priceAbove?: number;
  priceBelow?: number;
  percentChange?: number;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'transaction' | 'balance' | 'budget' | 'card' | 'account' | 'security' | 'marketing' | 'system' | 'reminder';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  channels: {
    email: boolean;
    sms: boolean;
    push: boolean;
    inApp: boolean;
  };
  data?: {
    transactionId?: string;
    accountId?: string;
    cardId?: string;
    amount?: number;
    currency?: string;
    category?: string;
  };
  status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed';
  readAt?: string;
  sentAt?: string;
  expiresAt?: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  status: 'success';
  results: number;
  total: number;
  data: {
    [key: string]: T[];
  };
}

export interface AuthResponse {
  status: 'success';
  token: string;
  data: {
    user: User;
  };
}
