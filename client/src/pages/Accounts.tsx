import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Plus, Wallet, Lock, Unlock, Trash2, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function Accounts() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [showBalances, setShowBalances] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState<number | null>(null);

  const { data: accounts, refetch } = trpc.accounts.list.useQuery(undefined, {
    enabled: !!user,
  });

  const createAccountMutation = trpc.accounts.create.useMutation({
    onSuccess: () => {
      toast.success("Account created successfully!");
      refetch();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const freezeAccountMutation = trpc.accounts.freeze.useMutation({
    onSuccess: () => {
      toast.success("Account frozen successfully!");
      refetch();
    },
  });

  const unfreezeAccountMutation = trpc.accounts.unfreeze.useMutation({
    onSuccess: () => {
      toast.success("Account unfrozen successfully!");
      refetch();
    },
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

  const accountTypes = ["checking", "savings", "money_market", "investment"] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6 md:p-12">
      {/* Header */}
      <div className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">My Accounts</h1>
          <p className="text-gray-400">Manage all your financial accounts</p>
        </div>
        <div className="flex gap-4 mt-6 md:mt-0">
          <Button
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10"
            onClick={() => setShowBalances(!showBalances)}
          >
            {showBalances ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
            {showBalances ? "Hide" : "Show"} Balances
          </Button>
          <Button
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
            onClick={() => {
              const type = accountTypes[Math.floor(Math.random() * accountTypes.length)];
              createAccountMutation.mutate({ accountType: type });
            }}
          >
            <Plus className="w-4 h-4 mr-2" /> New Account
          </Button>
        </div>
      </div>

      {/* Accounts Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {accounts?.data?.map((account, idx) => (
          <Card
            key={idx}
            className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-white/10 hover:border-purple-500/50 transition-all cursor-pointer group"
            onClick={() => setSelectedAccount(account.accountId)}
          >
            <CardHeader>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <CardTitle className="text-2xl capitalize">{account.accountType} Account</CardTitle>
                  <CardDescription className="text-sm">
                    {account.accountNumber}
                  </CardDescription>
                </div>
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-xl font-bold group-hover:scale-110 transition-transform">
                  <Wallet className="w-6 h-6" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Available Balance</p>
                  <p className="text-3xl font-bold">
                    {showBalances ? `$${account.balance.available}` : "****"}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-400">Pending</p>
                    <p className="text-lg font-semibold">
                      {showBalances ? `$${account.balance.pending}` : "****"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Reserved</p>
                    <p className="text-lg font-semibold">
                      {showBalances ? `$${account.balance.reserved}` : "****"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    account.status === "active"
                      ? "bg-green-500/20 text-green-300"
                      : account.status === "frozen"
                        ? "bg-blue-500/20 text-blue-300"
                        : "bg-red-500/20 text-red-300"
                  }`}
                >
                  {(account.status || "active").toUpperCase()}
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 border-white/20 text-white hover:bg-white/10"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/accounts/${account.accountId}`);
                  }}
                >
                  View Details
                </Button>
                {(account.status || "active") === "active" ? (
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-blue-500/30 text-blue-300 hover:bg-blue-500/10"
                    onClick={(e) => {
                      e.stopPropagation();
                      freezeAccountMutation.mutate({ accountId: account.accountId });
                    }}
                  >
                    <Lock className="w-4 h-4 mr-1" /> Freeze
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-green-500/30 text-green-300 hover:bg-green-500/10"
                    onClick={(e) => {
                      e.stopPropagation();
                      unfreezeAccountMutation.mutate({ accountId: account.accountId });
                    }}
                  >
                    <Unlock className="w-4 h-4 mr-1" /> Unfreeze
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {!accounts?.data || accounts.data.length === 0 ? (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Wallet className="w-16 h-16 text-gray-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Accounts Yet</h3>
            <p className="text-gray-400 mb-6">Create your first account to get started</p>
            <Button
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              onClick={() => {
                const type = accountTypes[Math.floor(Math.random() * accountTypes.length)];
                createAccountMutation.mutate({ accountType: type });
              }}
            >
              <Plus className="w-4 h-4 mr-2" /> Create Account
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {/* Account Details Modal */}
      {selectedAccount && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="bg-slate-900 border-white/20 max-w-md w-full">
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 mb-4">Account ID: {selectedAccount}</p>
              <Button
                variant="outline"
                className="w-full border-white/20 text-white hover:bg-white/10"
                onClick={() => setSelectedAccount(null)}
              >
                Close
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
