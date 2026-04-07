const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  accountId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
    required: true
  },
  transactionId: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['debit', 'credit', 'transfer'],
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: [0.01, 'Amount must be greater than 0']
  },
  currency: {
    type: String,
    required: true,
    default: 'USD',
    uppercase: true
  },
  description: {
    type: String,
    required: true,
    maxlength: [200, 'Description cannot exceed 200 characters']
  },
  category: {
    type: String,
    enum: [
      'food', 'transport', 'shopping', 'entertainment', 'bills',
      'healthcare', 'education', 'salary', 'investment', 'transfer',
      'loan', 'insurance', 'tax', 'other'
    ],
    required: true
  },
  subcategory: {
    type: String
  },
  merchant: {
    name: String,
    category: String,
    location: {
      address: String,
      city: String,
      state: String,
      country: String,
      zipCode: String
    }
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  balance: {
    type: Number,
    required: true
  },
  runningBalance: {
    type: Number,
    required: true
  },
  tags: [{
    type: String
  }],
  attachments: [{
    type: String // URLs to receipts or documents
  }],
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  isRecurring: {
    type: Boolean,
    default: false
  },
  recurringDetails: {
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'yearly']
    },
    nextDate: Date,
    endDate: Date
  },
  plaidTransactionId: {
    type: String
  },
  isExternal: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for performance
transactionSchema.index({ userId: 1, date: -1 });
transactionSchema.index({ accountId: 1, date: -1 });
transactionSchema.index({ transactionId: 1 });
transactionSchema.index({ category: 1 });
transactionSchema.index({ status: 1 });

// Update updatedAt on save
transactionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Transaction', transactionSchema);
