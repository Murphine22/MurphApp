'use client';

import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  CurrencyDollarIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  ClockIcon,
  StarIcon,
  ArrowUpRightIcon,
  ArrowDownRightIcon,
  SparklesIcon,
  WalletIcon
} from '@heroicons/react/24/outline';

const CryptoDashboard = () => {
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [timeRange, setTimeRange] = useState('24h');
  const [portfolio, setPortfolio] = useState(125430.50);
  const [totalProfit, setTotalProfit] = useState(15430.50);

  // Mock cryptocurrency data
  const cryptoData = [
    {
      symbol: 'BTC',
      name: 'Bitcoin',
      price: 45230.50,
      change: 2.5,
      changePercent: 5.2,
      marketCap: 882.3,
      volume: 28.5,
      supply: 19.5,
      holdings: 1.2,
      value: 54276.60,
      profit: 8230.60,
      sparkline: [43200, 43800, 44100, 44500, 44800, 45230]
    },
    {
      symbol: 'ETH',
      name: 'Ethereum',
      price: 3120.80,
      change: 45.20,
      changePercent: 1.5,
      marketCap: 374.8,
      volume: 15.2,
      supply: 120.1,
      holdings: 8.5,
      value: 26526.80,
      profit: 2150.80,
      sparkline: [3050, 3080, 3100, 3120, 3140, 3120]
    },
    {
      symbol: 'BNB',
      name: 'Binance Coin',
      price: 420.30,
      change: -5.20,
      changePercent: -1.2,
      marketCap: 64.8,
      volume: 1.8,
      supply: 154.2,
      holdings: 25,
      value: 10507.50,
      profit: 1207.50,
      sparkline: [425, 428, 426, 423, 421, 420]
    },
    {
      symbol: 'SOL',
      name: 'Solana',
      price: 105.60,
      change: 8.30,
      changePercent: 8.5,
      marketCap: 45.2,
      volume: 2.3,
      supply: 428.1,
      holdings: 50,
      value: 5280.00,
      profit: 880.00,
      sparkline: [97, 99, 101, 103, 104, 105]
    },
    {
      symbol: 'ADA',
      name: 'Cardano',
      price: 0.65,
      change: 0.02,
      changePercent: 3.2,
      marketCap: 22.8,
      volume: 0.8,
      supply: 35.1,
      holdings: 5000,
      value: 3250.00,
      profit: 450.00,
      sparkline: [0.62, 0.63, 0.64, 0.65, 0.66, 0.65]
    },
    {
      symbol: 'DOT',
      name: 'Polkadot',
      price: 8.45,
      change: -0.15,
      changePercent: -1.7,
      marketCap: 11.2,
      volume: 0.4,
      supply: 1.3,
      holdings: 100,
      value: 845.00,
      profit: -55.00,
      sparkline: [8.6, 8.55, 8.5, 8.45, 8.4, 8.45]
    }
  ];

  const portfolioData = [
    { time: '00:00', value: 120000 },
    { time: '04:00', value: 121500 },
    { time: '08:00', value: 122800 },
    { time: '12:00', value: 124200 },
    { time: '16:00', value: 125430 },
    { time: '20:00', value: 125430 },
  ];

  const volumeData = [
    { name: 'BTC', volume: 28.5, color: '#F7931A' },
    { name: 'ETH', volume: 15.2, color: '#627EEA' },
    { name: 'BNB', volume: 1.8, color: '#F3BA2F' },
    { name: 'SOL', volume: 2.3, color: '#00FFA3' },
    { name: 'ADA', volume: 0.8, color: '#0033AD' },
    { name: 'DOT', volume: 0.4, color: '#E6007A' },
  ];

  const marketTrends = [
    {
      title: 'Market Sentiment',
      value: 'Bullish',
      change: '+12%',
      icon: TrendingUpIcon,
      color: 'text-green-600'
    },
    {
      title: 'Fear & Greed Index',
      value: '72',
      change: '+8',
      icon: SparklesIcon,
      color: 'text-yellow-600'
    },
    {
      title: 'Total Market Cap',
      value: '$1.8T',
      change: '+5.2%',
      icon: GlobeAltIcon,
      color: 'text-blue-600'
    },
    {
      title: '24h Volume',
      value: '$89.2B',
      change: '-2.1%',
      icon: CurrencyDollarIcon,
      color: 'text-purple-600'
    }
  ];

  const selectedCryptoData = cryptoData.find(crypto => crypto.symbol === selectedCrypto);

  const formatPrice = (price: number) => {
    if (price >= 1000) {
      return `$${price.toLocaleString()}`;
    }
    return `$${price.toFixed(2)}`;
  };

  const formatMarketCap = (cap: number) => {
    if (cap >= 1000) {
      return `$${(cap / 1000).toFixed(1)}T`;
    }
    return `$${cap.toFixed(1)}B`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                <CurrencyDollarIcon className="h-8 w-8 mr-3 text-yellow-500" />
                Cryptocurrency Trading
              </h1>
              <p className="text-gray-600 dark:text-gray-400">Real-time crypto prices and portfolio management</p>
            </div>
            <div className="flex space-x-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="1h">1 Hour</option>
                <option value="24h">24 Hours</option>
                <option value="7d">7 Days</option>
                <option value="30d">30 Days</option>
              </select>
              <button className="flex items-center px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600">
                <WalletIcon className="h-4 w-4 mr-2" />
                Connect Wallet
              </button>
            </div>
          </div>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Portfolio Value</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  ${portfolio.toLocaleString()}
                </p>
                <div className="flex items-center mt-2">
                  <ArrowUpRightIcon className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm font-medium text-green-600">
                    +${totalProfit.toLocaleString()} ({((totalProfit / (portfolio - totalProfit)) * 100).toFixed(1)}%)
                  </span>
                </div>
              </div>
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <WalletIcon className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </div>

          {marketTrends.map((trend, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{trend.title}</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">{trend.value}</p>
                  <p className={`text-sm font-medium ${trend.color} mt-1`}>{trend.change}</p>
                </div>
                <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <trend.icon className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Cryptocurrency List */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Your Holdings</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {cryptoData.map((crypto) => (
                  <div
                    key={crypto.symbol}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedCrypto === crypto.symbol
                        ? 'bg-yellow-50 border-yellow-300 dark:bg-yellow-900/20 dark:border-yellow-700'
                        : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                    onClick={() => setSelectedCrypto(crypto.symbol)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-gray-900 dark:text-white">
                            {crypto.symbol.substring(0, 2)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{crypto.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{crypto.symbol}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900 dark:text-white">
                          {formatPrice(crypto.price)}
                        </p>
                        <div className={`flex items-center ${
                          crypto.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {crypto.changePercent >= 0 ? (
                            <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
                          ) : (
                            <ArrowTrendingDownIcon className="h-4 w-4 mr-1" />
                          )}
                          <span className="text-sm font-medium">
                            {crypto.changePercent >= 0 ? '+' : ''}{crypto.changePercent}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Holdings: {crypto.holdings}</span>
                        <span className="text-gray-600 dark:text-gray-400">Value: ${crypto.value.toLocaleString()}</span>
                        <span className={`font-medium ${
                          crypto.profit >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          P&L: {crypto.profit >= 0 ? '+' : ''}${crypto.profit.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Crypto Details */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {selectedCryptoData?.name} Details
              </h3>
            </div>
            <div className="p-6">
              {selectedCryptoData && (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        {formatPrice(selectedCryptoData.price)}
                      </span>
                      <div className={`flex items-center ${
                        selectedCryptoData.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {selectedCryptoData.changePercent >= 0 ? (
                          <ArrowTrendingUpIcon className="h-5 w-5 mr-1" />
                        ) : (
                          <ArrowTrendingDownIcon className="h-5 w-5 mr-1" />
                        )}
                        <span className="font-medium">
                          {selectedCryptoData.changePercent >= 0 ? '+' : ''}{selectedCryptoData.changePercent}%
                        </span>
                      </div>
                    </div>
                    <div className="h-20">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={selectedCryptoData.sparkline.map((price, index) => ({
                          index,
                          price
                        }))}>
                          <Line
                            type="monotone"
                            dataKey="price"
                            stroke={selectedCryptoData.changePercent >= 0 ? '#10B981' : '#EF4444'}
                            strokeWidth={2}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Market Cap</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatMarketCap(selectedCryptoData.marketCap)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">24h Volume</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        ${selectedCryptoData.volume}B
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Circulating Supply</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {selectedCryptoData.supply}M
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Your Holdings</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {selectedCryptoData.holdings}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Total Value</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        ${selectedCryptoData.value.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                      Buy {selectedCryptoData.symbol}
                    </button>
                    <button className="w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                      Sell {selectedCryptoData.symbol}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Portfolio Performance */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Portfolio Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={portfolioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Volume Distribution */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Volume Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={volumeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, volume }) => `${name}: ${volume}B`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="volume"
                >
                  {volumeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CryptoDashboard;
