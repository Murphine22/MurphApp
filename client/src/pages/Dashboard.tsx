import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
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
} from "recharts";
import { CreditCard, Wallet, TrendingUp, Send, Plus, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

const COLORS = ["#8b5cf6", "#3b82f6", "#ec4899", "#f59e0b"];

export default function Dashboard() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [showBalances, setShowBalances] = useState(true);

  const { data: accounts } = trpc.accounts.list.useQuery(undefined, {
    enabled: !!user,
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!user) {
    navigate("/");
    return null;
  }

  // Mock data for charts
  const spendingData = [
    { month: "Jan", amount: 2400 },
    { month: "Feb", amount: 1398 },
    { month: "Mar", amount: 9800 },
    { month: "Apr", amount: 3908 },
    { month: "May", amount: 4800 },
    { month: "Jun", amount: 3800 },
  ];

  const categoryData = [
    { name: "Shopping", value: 35 },
    { name: "Food", value: 25 },
    { name: "Transport", value: 20 },
    { name: "Others", value: 20 },
  ];

  const totalBalance = accounts?.data?.reduce((sum, acc) => sum + parseFloat(acc.balance.available || "0"), 0) || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6 md:p-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">
          Welcome back, <span className="text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">{user?.firstName}</span>
        </h1>
        <p className="text-gray-400">Here's your financial overview</p>
      </div>

      {/* Top Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">Total Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold">${showBalances ? totalBalance.toFixed(2) : "****"}</div>
                <p className="text-xs text-gray-400 mt-1">+2.5% from last month</p>
              </div>
              <Wallet className="w-12 h-12 text-purple-400 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold">{accounts?.data?.length || 0}</div>
                <p className="text-xs text-gray-400 mt-1">Active accounts</p>
              </div>
              <CreditCard className="w-12 h-12 text-blue-400 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-pink-500/20 to-pink-600/20 border-pink-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold">$2,450</div>
                <p className="text-xs text-gray-400 mt-1">Total spending</p>
              </div>
              <TrendingUp className="w-12 h-12 text-pink-400 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-orange-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold">$5,200</div>
                <p className="text-xs text-gray-400 mt-1">+12% growth</p>
              </div>
              <Send className="w-12 h-12 text-orange-400 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 mb-8">
        <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
          <Plus className="w-4 h-4 mr-2" /> New Account
        </Button>
        <Button className="bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600">
          <Send className="w-4 h-4 mr-2" /> Send Money
        </Button>
        <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
          <CreditCard className="w-4 h-4 mr-2" /> Add Card
        </Button>
        <Button
          variant="outline"
          className="border-white/20 text-white hover:bg-white/10"
          onClick={() => setShowBalances(!showBalances)}
        >
          {showBalances ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
          {showBalances ? "Hide" : "Show"} Balances
        </Button>
      </div>

      {/* Charts Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Spending Chart */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle>Spending Trend</CardTitle>
            <CardDescription>Last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.8)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                />
                <Line type="monotone" dataKey="amount" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: "#8b5cf6" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
            <CardDescription>Current month</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" labelLine={false} label={{ fill: "white" }} outerRadius={80} fill="#8b5cf6" dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.8)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Accounts Section */}
      <div className="grid md:grid-cols-3 gap-6">
        {accounts?.data?.map((account, idx) => (
          <Card key={idx} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-white/10 hover:border-purple-500/50 transition-all cursor-pointer group">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{account.accountType}</CardTitle>
                  <CardDescription className="text-xs">****{account.accountNumber?.slice(-4)}</CardDescription>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-sm font-bold group-hover:scale-110 transition-transform">
                  {account.accountType.charAt(0).toUpperCase()}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <p className="text-xs text-gray-400 mb-1">Available Balance</p>
                <p className="text-2xl font-bold">${showBalances ? account.balance.available : "****"}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 border-white/20 text-white hover:bg-white/10">
                  View
                </Button>
                <Button size="sm" className="flex-1 bg-purple-500 hover:bg-purple-600">
                  Transfer
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
