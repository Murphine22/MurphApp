'use client';

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar
} from 'recharts';
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CurrencyDollarIcon,
  CreditCardIcon,
  BanknotesIcon,
  ChartBarIcon,
  CalendarIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  GlobeAltIcon,
  BellIcon,
  ArrowUpRightIcon,
  ArrowDownRightIcon,
  SparklesIcon,
  CurrencyDollarIcon as DollarIcon
} from '@heroicons/react/24/outline';
import { format, subDays, startOfMonth, endOfMonth } from 'date-fns';

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('overview');

  // Mock data for demonstration
  const spendingData = useMemo(() => [
    { date: 'Jan', amount: 2400, budget: 3000 },
    { date: 'Feb', amount: 2210, budget: 3000 },
    { date: 'Mar', amount: 2290, budget: 3000 },
    { date: 'Apr', amount: 2000, budget: 3000 },
    { date: 'May', amount: 2181, budget: 3000 },
    { date: 'Jun', amount: 2500, budget: 3000 },
    { date: 'Jul', amount: 2100, budget: 3000 },
  ], []);

  const incomeExpenseData = useMemo(() => [
    { month: 'Jan', income: 5000, expense: 2400 },
    { month: 'Feb', income: 5200, expense: 2210 },
    { month: 'Mar', income: 4800, expense: 2290 },
    { month: 'Apr', income: 5100, expense: 2000 },
    { month: 'May', income: 5300, expense: 2181 },
    { month: 'Jun', income: 5500, expense: 2500 },
    { month: 'Jul', income: 5400, expense: 2100 },
  ], []);

  const categoryData = useMemo(() => [
    { name: 'Food & Dining', value: 450, color: '#3B82F6' },
    { name: 'Shopping', value: 320, color: '#10B981' },
    { name: 'Transportation', value: 280, color: '#F59E0B' },
    { name: 'Entertainment', value: 200, color: '#EF4444' },
    { name: 'Bills & Utilities', value: 850, color: '#8B5CF6' },
    { name: 'Healthcare', value: 150, color: '#EC4899' },
  ], []);

  const investmentData = useMemo(() => [
    { month: 'Jan', portfolio: 10000, returns: 2.5 },
    { month: 'Feb', portfolio: 10250, returns: 3.2 },
    { month: 'Mar', portfolio: 10576, returns: -1.8 },
    { month: 'Apr', portfolio: 10386, returns: 4.1 },
    { month: 'May', portfolio: 10812, returns: 2.8 },
    { month: 'Jun', portfolio: 11114, returns: 3.5 },
    { month: 'Jul', portfolio: 11503, returns: 4.2 },
  ], []);

  const savingsGoals = useMemo(() => [
    { name: 'Emergency Fund', current: 8000, target: 10000, percentage: 80 },
    { name: 'Vacation', current: 2500, target: 5000, percentage: 50 },
    { name: 'New Car', current: 15000, target: 30000, percentage: 50 },
    { name: 'Home Down Payment', current: 35000, target: 60000, percentage: 58 },
  ], []);

  const keyMetrics = useMemo(() => [
    {
      title: 'Net Worth',
      value: '$45,230',
      change: '+12.5%',
      trend: 'up',
      icon: DollarIcon,
      color: 'bg-blue-500'
    },
    {
      title: 'Monthly Savings',
      value: '$2,850',
      change: '+8.2%',
      trend: 'up',
      icon: BanknotesIcon,
      color: 'bg-green-500'
    },
    {
      title: 'Investment Returns',
      value: '+15.3%',
      change: '+3.1%',
      trend: 'up',
      icon: ArrowTrendingUpIcon,
      color: 'bg-purple-500'
    },
    {
      title: 'Credit Score',
      value: '742',
      change: '+5',
      trend: 'up',
      icon: CreditCardIcon,
      color: 'bg-yellow-500'
    },
  ], []);

  const aiInsights = useMemo(() => [
    {
      type: 'opportunity',
      title: 'Optimize Your Subscriptions',
      description: 'You could save $45/month by reviewing and consolidating your streaming services.',
      priority: 'high',
      icon: SparklesIcon
    },
    {
      type: 'warning',
      title: 'High Spending Alert',
      description: 'Your dining expenses are 23% higher than last month. Consider meal planning.',
      priority: 'medium',
      icon: BellIcon
    },
    {
      type: 'success',
      title: 'Savings Goal On Track',
      description: 'Great job! You\'re on track to reach your emergency fund goal 2 months early.',
      priority: 'low',
      icon: ArrowTrendingUpIcon
    },
  ], []);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                <ChartBarIcon className="h-8 w-8 mr-3 text-primary-600" />
                Advanced Analytics
              </h1>
              <p className="text-gray-600 dark:text-gray-400">Comprehensive financial insights and performance metrics</p>
            </div>
            <div className="flex space-x-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <button className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {keyMetrics.map((metric, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{metric.value}</p>
                  <div className="flex items-center mt-2">
                    {metric.trend === 'up' ? (
                      <ArrowUpRightIcon className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                      <ArrowDownRightIcon className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={`text-sm font-medium ${
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${metric.color}`}>
                  <metric.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Insights */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <SparklesIcon className="h-5 w-5 mr-2 text-purple-600" />
            AI-Powered Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {aiInsights.map((insight, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${
                  insight.type === 'opportunity'
                    ? 'bg-purple-50 border-purple-200 dark:bg-purple-900/20 dark:border-purple-800'
                    : insight.type === 'warning'
                    ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800'
                    : 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800'
                }`}
              >
                <div className="flex items-start">
                  <insight.icon className={`h-5 w-5 mt-1 mr-3 ${
                    insight.type === 'opportunity'
                      ? 'text-purple-600'
                      : insight.type === 'warning'
                      ? 'text-yellow-600'
                      : 'text-green-600'
                  }`} />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-white">{insight.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{insight.description}</p>
                    <span className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                      insight.priority === 'high'
                        ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        : insight.priority === 'medium'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                        : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                    }`}>
                      {insight.priority} priority
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Income vs Expense Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Income vs Expenses</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={incomeExpenseData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area type="monotone" dataKey="income" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
                <Area type="monotone" dataKey="expense" stackId="2" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Spending by Category */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} (${percentage}%)`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Investment Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Investment Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={investmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="portfolio" stroke="#8B5CF6" strokeWidth={2} dot={{ fill: '#8B5CF6' }} />
              <Line type="monotone" dataKey="returns" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Savings Goals Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Savings Goals Progress</h3>
          <div className="space-y-4">
            {savingsGoals.map((goal, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{goal.name}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-linear-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${goal.percentage}%` }}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 dark:text-gray-400">{goal.percentage}% complete</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    ${(goal.target - goal.current).toLocaleString()} remaining
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
