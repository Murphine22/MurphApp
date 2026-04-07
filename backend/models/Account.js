const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  accountNumber: {
    type: String,
    required: true,
    unique: true
  },
  accountType: {
    type: String,
    enum: ['checking', 'savings', 'investment', 'credit'],
    required: true
  },
  accountName: {
    type: String,
    required: true,
    maxlength: [100, 'Account name cannot exceed 100 characters']
  },
  balance: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Balance cannot be negative']
  },
  availableBalance: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Available balance cannot be negative']
  },
  currency: {
    type: String,
    required: true,
    default: 'USD',
    uppercase: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'frozen', 'closed'],
    default: 'active'
  },
  bankName: {
    type: String,
    required: true
  },
  routingNumber: {
    type: String,
    required: true
  },
  plaidAccountId: {
    type: String
  },
  plaidAccessToken: {
    type: String
  },
  isPrimary: {
    type: Boolean,
    default: false
  },
  overdraftLimit: {
    type: Number,
    default: 0,
    min: [0, 'Overdraft limit cannot be negative']
  },
  interestRate: {
    type: Number,
    default: 0,
    min: [0, 'Interest rate cannot be negative']
  },
  monthlyFee: {
    type: Number,
    default: 0,
    min: [0, 'Monthly fee cannot be negative']
  },
  lastTransactionDate: {
    type: Date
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
accountSchema.index({ userId: 1 });
accountSchema.index({ accountNumber: 1 });
accountSchema.index({ status: 1 });

// Update updatedAt on save
accountSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Account', accountSchema);
