import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react';

const COLORS = ['#8b5cf6', '#3b82f6', '#ec4899', '#f59e0b', '#10b981'];

interface DashboardAnalyticsProps {
  transactions?: any[];
  accounts?: any[];
}

export default function DashboardAnalytics({ transactions = [], accounts = [] }: DashboardAnalyticsProps) {
  // Calculate spending data
  const spendingByCategory = transactions
    ?.reduce(
      (acc, txn) => {
        const type = txn.type || 'other';
        const existing = acc.find((item) => item.name === type);
        if (existing) {
          existing.value += parseFloat(txn.amount || 0);
        } else {
          acc.push({ name: type, value: parseFloat(txn.amount || 0) });
        }
        return acc;
      },
      [] as Array<{ name: string; value: number }>
    )
    .sort((a, b) => b.value - a.value);

  // Calculate monthly spending trend
  const monthlyData = [
    { month: 'Jan', spent: 2400, received: 2210 },
    { month: 'Feb', spent: 1398, received: 2290 },
    { month: 'Mar', spent: 9800, received: 2000 },
    { month: 'Apr', spent: 3908, received: 2108 },
    { month: 'May', spent: 4800, received: 2810 },
    { month: 'Jun', spent: 3800, received: 2300 },
  ];

  // Calculate totals
  const totalSpent = transactions
    ?.filter((t) => t.type === 'transfer' || t.type === 'payment')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0) || 0;

  const totalReceived = transactions
    ?.filter((t) => t.type === 'deposit')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0) || 0;

  const totalBalance = accounts?.reduce((sum, acc) => sum + parseFloat(acc.balance || 0), 0) || 0;

  const avgTransaction = transactions?.length ? totalSpent / transactions.length : 0;

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300 flex items-center justify-between">
              Total Balance
              <DollarSign className="w-4 h-4 text-purple-400" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-400">${totalBalance.toFixed(2)}</p>
            <p className="text-xs text-gray-400 mt-2">Across all accounts</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300 flex items-center justify-between">
              Total Received
              <TrendingUp className="w-4 h-4 text-green-400" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-400">${totalReceived.toFixed(2)}</p>
            <p className="text-xs text-gray-400 mt-2">This month</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300 flex items-center justify-between">
              Total Spent
              <TrendingDown className="w-4 h-4 text-red-400" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-400">${totalSpent.toFixed(2)}</p>
            <p className="text-xs text-gray-400 mt-2">This month</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300 flex items-center justify-between">
              Avg Transaction
              <Target className="w-4 h-4 text-blue-400" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-400">${avgTransaction.toFixed(2)}</p>
            <p className="text-xs text-gray-400 mt-2">Average amount</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Spending Trend Chart */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle>Spending Trend</CardTitle>
            <CardDescription>Monthly spending vs received</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="spent"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ fill: '#ef4444', r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="received"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Spending by Category */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
            <CardDescription>Transaction breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={spendingByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${value.toFixed(0)}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {spendingByCategory?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#fff' }}
                  formatter={(value: any) => `$${value.toFixed(2)}`}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Budget Overview */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle>Budget Overview</CardTitle>
          <CardDescription>Monthly spending limits</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {[
            { category: 'Groceries', spent: 450, limit: 600, color: 'from-green-400 to-emerald-600' },
            { category: 'Entertainment', spent: 280, limit: 400, color: 'from-purple-400 to-pink-600' },
            { category: 'Utilities', spent: 150, limit: 200, color: 'from-blue-400 to-cyan-600' },
            { category: 'Transportation', spent: 320, limit: 500, color: 'from-orange-400 to-red-600' },
          ].map((budget) => {
            const percentage = (budget.spent / budget.limit) * 100;
            return (
              <div key={budget.category}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-300">{budget.category}</span>
                  <span className="text-sm text-gray-400">
                    ${budget.spent} / ${budget.limit}
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${budget.color} transition-all duration-300`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{percentage.toFixed(0)}% of budget used</p>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
