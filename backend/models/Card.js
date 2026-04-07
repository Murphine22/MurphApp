const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema({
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
  cardNumber: {
    type: String,
    required: true,
    unique: true
  },
  cardType: {
    type: String,
    enum: ['debit', 'credit'],
    required: true
  },
  cardBrand: {
    type: String,
    enum: ['visa', 'mastercard', 'amex', 'discover'],
    required: true
  },
  lastFourDigits: {
    type: String,
    required: true
  },
  expirationMonth: {
    type: Number,
    required: true,
    min: 1,
    max: 12
  },
  expirationYear: {
    type: Number,
    required: true,
    min: new Date().getFullYear()
  },
  cvv: {
    type: String,
    required: true,
    select: false
  },
  cardholderName: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'frozen', 'expired', 'cancelled'],
    default: 'active'
  },
  isVirtual: {
    type: Boolean,
    default: false
  },
  dailyLimit: {
    type: Number,
    default: 1000,
    min: [0, 'Daily limit cannot be negative']
  },
  monthlyLimit: {
    type: Number,
    default: 10000,
    min: [0, 'Monthly limit cannot be negative']
  },
  contactlessEnabled: {
    type: Boolean,
    default: true
  },
  onlineEnabled: {
    type: Boolean,
    default: true
  },
  internationalEnabled: {
    type: Boolean,
    default: false
  },
  pin: {
    type: String,
    select: false
  },
  issuedAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    required: true
  },
  lastUsed: {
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
cardSchema.index({ userId: 1 });
cardSchema.index({ accountId: 1 });
cardSchema.index({ cardNumber: 1 });
cardSchema.index({ status: 1 });

// Update updatedAt on save
cardSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Card', cardSchema);
