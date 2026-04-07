'use client';

import { useState, useMemo } from 'react';
import {
  GlobeAltIcon,
  CurrencyDollarIcon,
  BanknotesIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  ClockIcon,
  PaperAirplaneIcon,
  QrCodeIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  StarIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline';

const InternationalBanking = () => {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [transferType, setTransferType] = useState('wire');
  const [amount, setAmount] = useState('');
  const [recipientCountry, setRecipientCountry] = useState('');

  // Exchange rates (mock data)
  const exchangeRates = {
    USD: { EUR: 0.92, GBP: 0.79, JPY: 149.50, CNY: 7.24, INR: 83.12, CAD: 1.36, AUD: 1.52 },
    EUR: { USD: 1.09, GBP: 0.86, JPY: 162.89, CNY: 7.89, INR: 90.57, CAD: 1.48, AUD: 1.66 },
    GBP: { USD: 1.27, EUR: 1.16, JPY: 189.45, CNY: 9.17, INR: 105.31, CAD: 1.72, AUD: 1.93 },
    JPY: { USD: 0.0067, EUR: 0.0061, GBP: 0.0053, CNY: 0.048, INR: 0.56, CAD: 0.0091, AUD: 0.010 },
    CNY: { USD: 0.14, EUR: 0.13, GBP: 0.11, JPY: 20.65, INR: 11.48, CAD: 0.19, AUD: 0.21 },
    INR: { USD: 0.012, EUR: 0.011, GBP: 0.0095, JPY: 1.80, CNY: 0.087, CAD: 0.016, AUD: 0.018 },
    CAD: { USD: 0.74, EUR: 0.68, GBP: 0.58, JPY: 110.07, CNY: 5.32, INR: 61.15, AUD: 1.12 },
    AUD: { USD: 0.66, EUR: 0.60, GBP: 0.52, JPY: 98.36, CNY: 4.76, INR: 54.68, CAD: 0.89 }
  };

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$', flag: 'usd' },
    { code: 'EUR', name: 'Euro', symbol: '¢', flag: 'eur' },
    { code: 'GBP', name: 'British Pound', symbol: '£', flag: 'gbp' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: 'jpy' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: 'cny' },
    { code: 'INR', name: 'Indian Rupee', symbol: '¢', flag: 'inr' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: '$', flag: 'cad' },
    { code: 'AUD', name: 'Australian Dollar', symbol: '$', flag: 'aud' }
  ];

  const countries = [
    { code: 'US', name: 'United States', currency: 'USD', flag: 'us' },
    { code: 'GB', name: 'United Kingdom', currency: 'GBP', flag: 'gb' },
    { code: 'JP', name: 'Japan', currency: 'JPY', flag: 'jp' },
    { code: 'CN', name: 'China', currency: 'CNY', flag: 'cn' },
    { code: 'IN', name: 'India', currency: 'INR', flag: 'in' },
    { code: 'CA', name: 'Canada', currency: 'CAD', flag: 'ca' },
    { code: 'AU', name: 'Australia', currency: 'AUD', flag: 'au' },
    { code: 'DE', name: 'Germany', currency: 'EUR', flag: 'de' },
    { code: 'FR', name: 'France', currency: 'EUR', flag: 'fr' },
    { code: 'IT', name: 'Italy', currency: 'EUR', flag: 'it' }
  ];

  const multiCurrencyAccounts = [
    {
      id: 1,
      type: 'Checking',
      currency: 'USD',
      balance: 15420.50,
      equivalent: 15420.50,
      accountNumber: '****1234',
      bankName: 'Chase Bank',
      country: 'US',
      status: 'active'
    },
    {
      id: 2,
      type: 'Savings',
      currency: 'EUR',
      balance: 8750.30,
      equivalent: 9537.83,
      accountNumber: '****5678',
      bankName: 'Deutsche Bank',
      country: 'DE',
      status: 'active'
    },
    {
      id: 3,
      type: 'Business',
      currency: 'GBP',
      balance: 12500.00,
      equivalent: 15875.00,
      accountNumber: '****9012',
      bankName: 'HSBC UK',
      country: 'GB',
      status: 'active'
    },
    {
      id: 4,
      type: 'Investment',
      currency: 'JPY',
      balance: 2500000,
      equivalent: 16722.41,
      accountNumber: '****3456',
      bankName: 'Mizuho Bank',
      country: 'JP',
      status: 'active'
    }
  ];

  const recentTransfers = [
    {
      id: 1,
      type: 'wire',
      from: 'USD',
      to: 'EUR',
      amount: 5000,
      convertedAmount: 4600,
      recipient: 'Marie Dubois',
      recipientBank: 'BNP Paribas',
      status: 'completed',
      date: '2024-01-15',
      fee: 25,
      reference: 'Invoice #2024-001'
    },
    {
      id: 2,
      type: 'swift',
      from: 'GBP',
      to: 'USD',
      amount: 2000,
      convertedAmount: 2540,
      recipient: 'John Smith',
      recipientBank: 'Bank of America',
      status: 'pending',
      date: '2024-01-14',
      fee: 15,
      reference: 'Family support'
    },
    {
      id: 3,
      type: 'sepa',
      from: 'EUR',
      to: 'EUR',
      amount: 1500,
      convertedAmount: 1500,
      recipient: 'Giuseppe Rossi',
      recipientBank: 'UniCredit',
      status: 'completed',
      date: '2024-01-13',
      fee: 0,
      reference: 'Payment for services'
    },
    {
      id: 4,
      type: 'wire',
      from: 'USD',
      to: 'CNY',
      amount: 3000,
      convertedAmount: 21720,
      recipient: 'Li Wei',
      recipientBank: 'ICBC',
      status: 'processing',
      date: '2024-01-12',
      fee: 30,
      reference: 'Business transaction'
    }
  ];

  const transferOptions = [
    {
      type: 'wire',
      name: 'Wire Transfer',
      description: 'Fast and secure international transfers',
      time: '1-2 business days',
      fee: '$25-$50',
      limit: '$50,000 per transaction',
      icon: BanknotesIcon,
      color: 'bg-blue-500'
    },
    {
      type: 'swift',
      name: 'SWIFT Transfer',
      description: 'Global network for international payments',
      time: '2-5 business days',
      fee: '$15-$35',
      limit: '$25,000 per transaction',
      icon: GlobeAltIcon,
      color: 'bg-green-500'
    },
    {
      type: 'sepa',
      name: 'SEPA Transfer',
      description: 'Eurozone instant transfers',
      time: 'Instant',
      fee: 'Free',
      limit: '¢50,000 per transaction',
      icon: ArrowTrendingUpIcon,
      color: 'bg-purple-500'
    },
    {
      type: 'crypto',
      name: 'Crypto Transfer',
      description: 'Blockchain-based transfers',
      time: 'Minutes',
      fee: '0.5%-2%',
      limit: 'Unlimited',
      icon: CreditCardIcon,
      color: 'bg-yellow-500'
    }
  ];

  const calculateExchange = (from: string, to: string, amount: number) => {
    if (from === to) return amount;
    const fromRates = exchangeRates[from as keyof typeof exchangeRates];
    const rate = fromRates?.[to as keyof typeof fromRates];
    return rate ? amount * rate : amount;
  };

  const formatCurrency = (amount: number, currency: string) => {
    const currencyInfo = currencies.find(c => c.code === currency);
    const symbol = currencyInfo?.symbol || '$';
    
    if (currency === 'JPY') {
      return `¥${amount.toLocaleString()}`;
    }
    return `${symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'processing':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'failed':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return CheckCircleIcon;
      case 'pending':
        return ClockIcon;
      case 'processing':
        return ArrowTrendingUpIcon;
      case 'failed':
        return XCircleIcon;
      default:
        return ExclamationCircleIcon;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <GlobeAltIcon className="h-8 w-8 mr-3 text-blue-600" />
            International Banking
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Multi-currency accounts and global transfers</p>
        </div>

        {/* Multi-Currency Accounts */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Multi-Currency Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {multiCurrencyAccounts.map((account) => (
              <div key={account.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        {account.currency}
                      </span>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{account.type}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{account.bankName}</p>
                    </div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    account.status === 'active' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Balance</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatCurrency(account.balance, account.currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">USD Equivalent</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      ${account.equivalent.toLocaleString()}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-600 dark:text-gray-400">{account.accountNumber}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Currency Exchange Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Currency Exchange Calculator</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    From Currency
                  </label>
                  <select
                    value={selectedCurrency}
                    onChange={(e) => setSelectedCurrency(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    {currencies.map((currency) => (
                      <option key={currency.code} value={currency.code}>
                        {currency.code} - {currency.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    To Currency
                  </label>
                  <select
                    value={recipientCountry}
                    onChange={(e) => setRecipientCountry(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    {currencies.map((currency) => (
                      <option key={currency.code} value={currency.code}>
                        {currency.code} - {currency.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Amount
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
              {amount && recipientCountry && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Exchange Rate</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      1 {selectedCurrency} = {
                        (() => {
                          const rate = calculateExchange(selectedCurrency, recipientCountry, 1);
                          return rate.toFixed(4);
                        })()
                      } {recipientCountry}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">You'll receive</span>
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatCurrency(
                        calculateExchange(selectedCurrency, recipientCountry, parseFloat(amount) || 0),
                        recipientCountry
                      )}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Exchange Rates Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Live Exchange Rates</h3>
            <div className="space-y-3">
              {currencies.slice(0, 6).map((currency) => (
                <div key={currency.code} className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {currency.code}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {exchangeRates['USD']?.[currency.code as keyof typeof exchangeRates.USD]?.toFixed(4) || 'N/A'}
                    </p>
                    <p className={`text-xs ${
                      Math.random() > 0.5 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {Math.random() > 0.5 ? '+' : '-'}{(Math.random() * 2).toFixed(2)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transfer Options */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Transfer Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {transferOptions.map((option) => (
              <div
                key={option.type}
                className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border-2 cursor-pointer transition-all ${
                  transferType === option.type
                    ? 'border-primary-500'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
                onClick={() => setTransferType(option.type)}
              >
                <div className={`w-12 h-12 ${option.color} rounded-lg flex items-center justify-center mb-4`}>
                  <option.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{option.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{option.description}</p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Time:</span>
                    <span className="text-gray-900 dark:text-white">{option.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Fee:</span>
                    <span className="text-gray-900 dark:text-white">{option.fee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Limit:</span>
                    <span className="text-gray-900 dark:text-white">{option.limit}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transfers */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transfers</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentTransfers.map((transfer) => {
                const StatusIcon = getStatusIcon(transfer.status);
                return (
                  <div key={transfer.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          transfer.type === 'wire' ? 'bg-blue-100 dark:bg-blue-900' :
                          transfer.type === 'swift' ? 'bg-green-100 dark:bg-green-900' :
                          transfer.type === 'sepa' ? 'bg-purple-100 dark:bg-purple-900' :
                          'bg-yellow-100 dark:bg-yellow-900'
                        }`}>
                          <BanknotesIcon className={`h-5 w-5 ${
                            transfer.type === 'wire' ? 'text-blue-600 dark:text-blue-400' :
                            transfer.type === 'swift' ? 'text-green-600 dark:text-green-400' :
                            transfer.type === 'sepa' ? 'text-purple-600 dark:text-purple-400' :
                            'text-yellow-600 dark:text-yellow-400'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {transfer.recipient}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {transfer.recipientBank}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            {transfer.reference}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {formatCurrency(transfer.amount, transfer.from)}
                          </span>
                          <ArrowTrendingUpIcon className="h-4 w-4 text-gray-400" />
                          <span className="font-medium text-gray-900 dark:text-white">
                            {formatCurrency(transfer.convertedAmount, transfer.to)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transfer.status)}`}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {transfer.status}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-500">
                            {transfer.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternationalBanking;
