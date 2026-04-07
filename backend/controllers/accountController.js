const Account = require('../models/Account');
const Transaction = require('../models/Transaction');
const { catchAsync, generateAccountNumber } = require('../utils/helpers');
const AppError = require('../utils/AppError');

exports.getAccounts = catchAsync(async (req, res, next) => {
  const accounts = await Account.find({ userId: req.user.id }).sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: accounts.length,
    data: {
      accounts
    }
  });
});

exports.createAccount = catchAsync(async (req, res, next) => {
  const accountData = {
    ...req.body,
    userId: req.user.id,
    accountNumber: generateAccountNumber()
  };

  const account = await Account.create(accountData);

  res.status(201).json({
    status: 'success',
    data: {
      account
    }
  });
});

exports.getAccount = catchAsync(async (req, res, next) => {
  const account = await Account.findOne({ _id: req.params.id, userId: req.user.id });

  if (!account) {
    return next(new AppError('No account found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      account
    }
  });
});

exports.updateAccount = catchAsync(async (req, res, next) => {
  const account = await Account.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!account) {
    return next(new AppError('No account found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      account
    }
  });
});

exports.deleteAccount = catchAsync(async (req, res, next) => {
  const account = await Account.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

  if (!account) {
    return next(new AppError('No account found with that ID', 404));
  }

  res.status(204).json({
    status: 'success',
    data: null
  });
});

exports.getBalance = catchAsync(async (req, res, next) => {
  const account = await Account.findOne({ _id: req.params.id, userId: req.user.id });

  if (!account) {
    return next(new AppError('No account found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      balance: account.balance,
      availableBalance: account.availableBalance
    }
  });
});

exports.transferFunds = catchAsync(async (req, res, next) => {
  const { toAccountId, amount, description } = req.body;
  const fromAccountId = req.params.id;

  // Find accounts
  const fromAccount = await Account.findOne({ _id: fromAccountId, userId: req.user.id });
  const toAccount = await Account.findById(toAccountId);

  if (!fromAccount || !toAccount) {
    return next(new AppError('Invalid account(s)', 404));
  }

  if (fromAccount.balance < amount) {
    return next(new AppError('Insufficient funds', 400));
  }

  // Update balances
  fromAccount.balance -= amount;
  fromAccount.availableBalance -= amount;
  toAccount.balance += amount;
  toAccount.availableBalance += amount;

  await fromAccount.save();
  await toAccount.save();

  // Create transactions
  const { generateTransactionId } = require('../utils/helpers');
  
  await Transaction.create([{
    userId: req.user.id,
    accountId: fromAccountId,
    transactionId: generateTransactionId(),
    type: 'debit',
    amount,
    currency: fromAccount.currency,
    description: description || `Transfer to ${toAccount.accountName}`,
    category: 'transfer',
    date: new Date(),
    balance: fromAccount.balance,
    runningBalance: fromAccount.balance
  }, {
    userId: toAccount.userId,
    accountId: toAccountId,
    transactionId: generateTransactionId(),
    type: 'credit',
    amount,
    currency: toAccount.currency,
    description: description || `Transfer from ${fromAccount.accountName}`,
    category: 'transfer',
    date: new Date(),
    balance: toAccount.balance,
    runningBalance: toAccount.balance
  }]);

  res.status(200).json({
    status: 'success',
    message: 'Transfer completed successfully'
  });
});
