const Transaction = require('../models/Transaction');
const Account = require('../models/Account');
const { catchAsync, generateTransactionId } = require('../utils/helpers');
const AppError = require('../utils/AppError');

exports.getTransactions = catchAsync(async (req, res, next) => {
  const { page = 1, limit = 20, category, dateFrom, dateTo } = req.query;
  
  let query = { userId: req.user.id };
  
  if (category) query.category = category;
  if (dateFrom || dateTo) {
    query.date = {};
    if (dateFrom) query.date.$gte = new Date(dateFrom);
    if (dateTo) query.date.$lte = new Date(dateTo);
  }

  const transactions = await Transaction.find(query)
    .sort({ date: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .populate('accountId', 'accountName accountNumber');

  const total = await Transaction.countDocuments(query);

  res.status(200).json({
    status: 'success',
    results: transactions.length,
    total,
    data: {
      transactions
    }
  });
});

exports.createTransaction = catchAsync(async (req, res, next) => {
  const transactionData = {
    ...req.body,
    userId: req.user.id,
    transactionId: generateTransactionId(),
    date: new Date()
  };

  const transaction = await Transaction.create(transactionData);

  // Update account balance
  const account = await Account.findById(transaction.accountId);
  if (transaction.type === 'debit') {
    account.balance -= transaction.amount;
    account.availableBalance -= transaction.amount;
  } else {
    account.balance += transaction.amount;
    account.availableBalance += transaction.amount;
  }
  await account.save();

  res.status(201).json({
    status: 'success',
    data: {
      transaction
    }
  });
});

exports.getTransaction = catchAsync(async (req, res, next) => {
  const transaction = await Transaction.findOne({ _id: req.params.id, userId: req.user.id })
    .populate('accountId', 'accountName accountNumber');

  if (!transaction) {
    return next(new AppError('No transaction found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      transaction
    }
  });
});

exports.getTransactionSummary = catchAsync(async (req, res, next) => {
  const { period = 'month' } = req.query;
  
  let dateFrom;
  const now = new Date();
  
  if (period === 'week') {
    dateFrom = new Date(now.setDate(now.getDate() - 7));
  } else if (period === 'month') {
    dateFrom = new Date(now.setMonth(now.getMonth() - 1));
  } else {
    dateFrom = new Date(now.setFullYear(now.getFullYear() - 1));
  }

  const summary = await Transaction.aggregate([
    {
      $match: {
        userId: req.user._id,
        date: { $gte: dateFrom }
      }
    },
    {
      $group: {
        _id: '$category',
        totalAmount: { $sum: '$amount' },
        count: { $sum: 1 }
      }
    }
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      summary
    }
  });
});

exports.updateTransaction = catchAsync(async (req, res, next) => {
  const transaction = await Transaction.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!transaction) {
    return next(new AppError('No transaction found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      transaction
    }
  });
});

exports.deleteTransaction = catchAsync(async (req, res, next) => {
  const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

  if (!transaction) {
    return next(new AppError('No transaction found with that ID', 404));
  }

  res.status(204).json({
    status: 'success',
    data: null
  });
});
