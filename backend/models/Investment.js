const mongoose = require('mongoose');

const investmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  portfolioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Portfolio'
  },
  investmentType: {
    type: String,
    enum: ['stock', 'bond', 'etf', 'mutual_fund', 'crypto', 'real_estate', 'commodity'],
    required: true
  },
  symbol: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [0, 'Quantity cannot be negative']
  },
  averageCost: {
    type: Number,
    required: true,
    min: [0, 'Average cost cannot be negative']
  },
  currentPrice: {
    type: Number,
    required: true,
    min: [0, 'Current price cannot be negative']
  },
  totalValue: {
    type: Number,
    required: true,
    default: function() {
      return this.quantity * this.currentPrice;
    }
  },
  totalCost: {
    type: Number,
    required: true,
    default: function() {
      return this.quantity * this.averageCost;
    }
  },
  unrealizedGainLoss: {
    type: Number,
    default: function() {
      return this.totalValue - this.totalCost;
    }
  },
  unrealizedGainLossPercent: {
    type: Number,
    default: function() {
      return this.totalCost > 0 ? ((this.totalValue - this.totalCost) / this.totalCost) * 100 : 0;
    }
  },
  currency: {
    type: String,
    required: true,
    default: 'USD',
    uppercase: true
  },
  exchange: {
    type: String
  },
  sector: {
    type: String
  },
  dividendYield: {
    type: Number,
    default: 0
  },
  lastDividend: {
    type: Date
  },
  status: {
    type: String,
    enum: ['active', 'sold', 'inactive'],
    default: 'active'
  },
  purchaseDate: {
    type: Date,
    required: true
  },
  sellDate: {
    type: Date
  },
  sellPrice: {
    type: Number
  },
  realizedGainLoss: {
    type: Number
  },
  transactions: [{
    type: {
      type: String,
      enum: ['buy', 'sell', 'dividend'],
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    fees: {
      type: Number,
      default: 0
    }
  }],
  watchlist: {
    type: Boolean,
    default: false
  },
  alerts: {
    priceAbove: Number,
    priceBelow: Number,
    percentChange: Number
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
investmentSchema.index({ userId: 1 });
investmentSchema.index({ symbol: 1 });
investmentSchema.index({ investmentType: 1 });
investmentSchema.index({ status: 1 });

// Update totals on save
investmentSchema.pre('save', function(next) {
  this.totalValue = this.quantity * this.currentPrice;
  this.totalCost = this.quantity * this.averageCost;
  this.unrealizedGainLoss = this.totalValue - this.totalCost;
  this.unrealizedGainLossPercent = this.totalCost > 0 ? ((this.totalValue - this.totalCost) / this.totalCost) * 100 : 0;
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Investment', investmentSchema);
