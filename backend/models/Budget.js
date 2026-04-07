const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    maxlength: [100, 'Budget name cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  period: {
    type: String,
    enum: ['weekly', 'monthly', 'yearly'],
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  totalBudget: {
    type: Number,
    required: true,
    min: [0, 'Total budget cannot be negative']
  },
  spent: {
    type: Number,
    default: 0,
    min: [0, 'Spent amount cannot be negative']
  },
  remaining: {
    type: Number,
    default: function() {
      return this.totalBudget - this.spent;
    }
  },
  categories: [{
    category: {
      type: String,
      required: true,
      enum: [
        'food', 'transport', 'shopping', 'entertainment', 'bills',
        'healthcare', 'education', 'salary', 'investment', 'transfer',
        'loan', 'insurance', 'tax', 'other'
      ]
    },
    budgetedAmount: {
      type: Number,
      required: true,
      min: [0, 'Budgeted amount cannot be negative']
    },
    spent: {
      type: Number,
      default: 0,
      min: [0, 'Spent amount cannot be negative']
    },
    remaining: {
      type: Number,
      default: function() {
        return this.budgetedAmount - this.spent;
      }
    }
  }],
  alerts: {
    enabled: {
      type: Boolean,
      default: true
    },
    threshold: {
      type: Number,
      default: 80, // Alert when 80% of budget is spent
      min: [1, 'Threshold must be at least 1%'],
      max: [100, 'Threshold cannot exceed 100%']
    }
  },
  isActive: {
    type: Boolean,
    default: true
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
budgetSchema.index({ userId: 1 });
budgetSchema.index({ period: 1 });
budgetSchema.index({ isActive: 1 });

// Update updatedAt on save
budgetSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  this.remaining = this.totalBudget - this.spent;
  
  // Update category remaining amounts
  this.categories.forEach(category => {
    category.remaining = category.budgetedAmount - category.spent;
  });
  
  next();
});

module.exports = mongoose.model('Budget', budgetSchema);
