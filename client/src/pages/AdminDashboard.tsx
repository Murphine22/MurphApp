import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useState, useEffect } from "react";
import { AlertCircle, Users, TrendingUp, Activity, Lock, Trash2, Shield, LogOut } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface UserStats {
  totalUsers: number;
  activeUsers: number;
  newUsersThisMonth: number;
  suspendedUsers: number;
}

interface TransactionStats {
  totalTransactions: number;
  totalVolume: string;
  averageTransaction: string;
  transactionsByType: Array<{ type: string; count: number; volume: string }>;
}

interface SystemHealth {
  uptime: string;
  apiResponseTime: number;
  databaseStatus: 'healthy' | 'warning' | 'critical';
  memoryUsage: number;
  cpuUsage: number;
}

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const [userStats, setUserStats] = useState<UserStats>({
    totalUsers: 0,
    activeUsers: 0,
    newUsersThisMonth: 0,
    suspendedUsers: 0,
  });

  const [transactionStats, setTransactionStats] = useState<TransactionStats>({
    totalTransactions: 0,
    totalVolume: "0",
    averageTransaction: "0",
    transactionsByType: [],
  });

  const [systemHealth, setSystemHealth] = useState<SystemHealth>({
    uptime: "99.9%",
    apiResponseTime: 45,
    databaseStatus: "healthy",
    memoryUsage: 62,
    cpuUsage: 38,
  });

  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [suspendReason, setSuspendReason] = useState("");

  // Check if user is admin
  useEffect(() => {
    if (!loading && user?.role !== "admin") {
      window.location.href = "/";
    }
  }, [user, loading]);

  // Mock data for charts
  const transactionTrend = [
    { month: "Jan", volume: 125000 },
    { month: "Feb", volume: 145000 },
    { month: "Mar", volume: 168000 },
    { month: "Apr", volume: 192000 },
    { month: "May", volume: 215000 },
    { month: "Jun", volume: 248000 },
  ];

  const userGrowth = [
    { month: "Jan", users: 450 },
    { month: "Feb", users: 520 },
    { month: "Mar", users: 610 },
    { month: "Apr", users: 720 },
    { month: "May", users: 850 },
    { month: "Jun", users: 1020 },
  ];

  const transactionBreakdown = [
    { name: "Transfers", value: 45 },
    { name: "Deposits", value: 25 },
    { name: "Withdrawals", value: 20 },
    { name: "Payments", value: 10 },
  ];

  const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"];

  const handleSuspendUser = () => {
    if (!selectedUser) return;
    toast.success(`User ${selectedUser.email} has been suspended`);
    setShowSuspendModal(false);
    setSuspendReason("");
  };

  const handlePromoteUser = () => {
    if (!selectedUser) return;
    toast.success(`User ${selectedUser.email} has been promoted to admin`);
  };

  const handleDeleteUser = () => {
    if (!selectedUser) return;
    toast.success(`User ${selectedUser.email} has been deleted`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-4">You do not have permission to access this page.</p>
          <Button onClick={() => (window.location.href = "/")}>Go Home</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">System overview and user management</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Total Users</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{userStats.totalUsers}</p>
              </div>
              <Users className="h-10 w-10 text-purple-600 dark:text-purple-400" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900 dark:to-cyan-800 border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Active Users</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{userStats.activeUsers}</p>
              </div>
              <Activity className="h-10 w-10 text-cyan-600 dark:text-cyan-400" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Transactions</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{transactionStats.totalTransactions}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-600 dark:text-green-400" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900 dark:to-amber-800 border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Suspended</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{userStats.suspendedUsers}</p>
              </div>
              <Lock className="h-10 w-10 text-amber-600 dark:text-amber-400" />
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Transaction Trend */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Transaction Volume Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={transactionTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="volume" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: "#8b5cf6" }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* User Growth */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">User Growth</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={userGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="users" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Transaction Breakdown & System Health */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Transaction Breakdown */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Transaction Types</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={transactionBreakdown} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name} ${value}%`} outerRadius={100} fill="#8884d8" dataKey="value">
                  {transactionBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* System Health */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">System Health</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">API Response Time</span>
                  <span className="text-sm font-bold text-green-600">{systemHealth.apiResponseTime}ms</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: `${Math.min(systemHealth.apiResponseTime / 2, 100)}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Memory Usage</span>
                  <span className="text-sm font-bold text-blue-600">{systemHealth.memoryUsage}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${systemHealth.memoryUsage}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">CPU Usage</span>
                  <span className="text-sm font-bold text-purple-600">{systemHealth.cpuUsage}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${systemHealth.cpuUsage}%` }}></div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Uptime:</span> {systemHealth.uptime}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  <span className="font-medium">Database:</span>{" "}
                  <span className={systemHealth.databaseStatus === "healthy" ? "text-green-600" : "text-red-600"}>
                    {systemHealth.databaseStatus}
                  </span>
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* User Management */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">User Management</h2>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All Users</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="suspended">Suspended</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-4">
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">User {i}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">user{i}@example.com</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => {
                      setSelectedUser({ email: `user${i}@example.com` });
                      setShowUserModal(true);
                    }}>
                      Manage
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="active" className="mt-4">
              <p className="text-gray-600 dark:text-gray-400">Showing active users...</p>
            </TabsContent>

            <TabsContent value="suspended" className="mt-4">
              <p className="text-gray-600 dark:text-gray-400">No suspended users</p>
            </TabsContent>
          </Tabs>
        </Card>
      </div>

      {/* User Management Modal */}
      <Dialog open={showUserModal} onOpenChange={setShowUserModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Manage User</DialogTitle>
            <DialogDescription>{selectedUser?.email}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <Button onClick={handlePromoteUser} className="w-full" variant="default">
              <Shield className="mr-2 h-4 w-4" />
              Promote to Admin
            </Button>
            <Button onClick={() => setShowSuspendModal(true)} className="w-full" variant="destructive">
              <Lock className="mr-2 h-4 w-4" />
              Suspend Account
            </Button>
            <Button onClick={handleDeleteUser} className="w-full" variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete User
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Suspend User Modal */}
      <Dialog open={showSuspendModal} onOpenChange={setShowSuspendModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Suspend User</DialogTitle>
            <DialogDescription>Provide a reason for suspension</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="reason">Reason</Label>
              <Input
                id="reason"
                placeholder="Enter suspension reason"
                value={suspendReason}
                onChange={(e) => setSuspendReason(e.target.value)}
                className="mt-2"
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={() => setShowSuspendModal(false)} variant="outline" className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleSuspendUser} variant="destructive" className="flex-1">
                Suspend
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
