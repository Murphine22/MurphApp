import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Send, ArrowUpRight, ArrowDownLeft, Search, Filter, Download } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { TransactionExport } from "@/components/TransactionExport";

export default function Transactions() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "sent" | "received">("all");

  const { data: transactions } = trpc.transactions.list.useQuery(
    { limit: 50, offset: 0 },
    { enabled: !!user }
  );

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

  const filteredTransactions = transactions?.data?.filter((txn) => {
    const matchesSearch =
      txn.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.transactionId?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterType === "all" ||
      (filterType === "sent" && txn.type === "transfer") ||
      (filterType === "received" && txn.type === "deposit");

    return matchesSearch && matchesFilter;
  });

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "transfer":
        return <Send className="w-5 h-5" />;
      case "deposit":
        return <ArrowDownLeft className="w-5 h-5" />;
      default:
        return <ArrowUpRight className="w-5 h-5" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "transfer":
        return "text-purple-400";
      case "deposit":
        return "text-green-400";
      default:
        return "text-orange-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6 md:p-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Transactions</h1>
        <p className="text-gray-400">View and manage your transaction history</p>
      </div>

      {/* Search and Filter */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filterType === "all" ? "default" : "outline"}
            className={filterType === "all" ? "bg-purple-500 hover:bg-purple-600" : "border-white/20 text-white hover:bg-white/10"}
            onClick={() => setFilterType("all")}
          >
            All
          </Button>
          <Button
            variant={filterType === "sent" ? "default" : "outline"}
            className={filterType === "sent" ? "bg-purple-500 hover:bg-purple-600" : "border-white/20 text-white hover:bg-white/10"}
            onClick={() => setFilterType("sent")}
          >
            Sent
          </Button>
          <Button
            variant={filterType === "received" ? "default" : "outline"}
            className={filterType === "received" ? "bg-purple-500 hover:bg-purple-600" : "border-white/20 text-white hover:bg-white/10"}
            onClick={() => setFilterType("received")}
          >
            Received
          </Button>
        </div>
      </div>

      {/* Transactions List */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>{filteredTransactions?.length || 0} transactions</CardDescription>
          </div>
          <TransactionExport />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTransactions && filteredTransactions.length > 0 ? (
              filteredTransactions.map((txn, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-full bg-white/10 flex items-center justify-center ${getTransactionColor(txn.type || "")}`}>
                      {getTransactionIcon(txn.type || "")}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold capitalize">{txn.type || "Transaction"}</p>
                      <p className="text-sm text-gray-400">{txn.description || txn.transactionId}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className={`font-semibold text-lg ${txn.type === "deposit" ? "text-green-400" : "text-white"}`}>
                        {txn.type === "deposit" ? "+" : "-"}${txn.amount}
                      </p>
                      <p className="text-xs text-gray-400">
                        {txn.status === "completed" ? "Completed" : txn.status === "pending" ? "Pending" : "Failed"}
                      </p>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        txn.status === "completed"
                          ? "bg-green-500/20 text-green-300"
                          : txn.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-300"
                            : "bg-red-500/20 text-red-300"
                      }`}
                    >
                      {(txn.status || "pending").toUpperCase()}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Send className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">No transactions found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">Total Received</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-400">$12,450</p>
            <p className="text-xs text-gray-400 mt-2">This month</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">Total Sent</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-400">$8,320</p>
            <p className="text-xs text-gray-400 mt-2">This month</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30 backdrop-blur-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">Average Transaction</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-400">$1,245</p>
            <p className="text-xs text-gray-400 mt-2">This month</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
