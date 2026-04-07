import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Plus, Trash2, Lock, Unlock, Star } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function Cards() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [showCardNumbers, setShowCardNumbers] = useState(false);

  const { data: cards, refetch } = trpc.cards.list.useQuery(undefined, {
    enabled: !!user,
  });

  const deleteCardMutation = trpc.cards.delete.useMutation({
    onSuccess: () => {
      toast.success("Card deleted successfully!");
      refetch();
    },
  });

  const blockCardMutation = trpc.cards.block.useMutation({
    onSuccess: () => {
      toast.success("Card blocked successfully!");
      refetch();
    },
  });

  const unblockCardMutation = trpc.cards.unblock.useMutation({
    onSuccess: () => {
      toast.success("Card unblocked successfully!");
      refetch();
    },
  });

  const setDefaultCardMutation = trpc.cards.setDefault.useMutation({
    onSuccess: () => {
      toast.success("Card set as default!");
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

  const getCardColor = (brand: string) => {
    switch (brand?.toLowerCase()) {
      case "visa":
        return "from-blue-600 to-blue-800";
      case "mastercard":
        return "from-red-600 to-orange-600";
      case "amex":
        return "from-green-600 to-emerald-700";
      default:
        return "from-purple-600 to-pink-600";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6 md:p-12">
      {/* Header */}
      <div className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">My Cards</h1>
          <p className="text-gray-400">Manage your payment cards</p>
        </div>
        <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 mt-6 md:mt-0">
          <Plus className="w-4 h-4 mr-2" /> Add Card
        </Button>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {cards?.data?.map((card, idx) => (
          <div key={idx} className="group">
            {/* Card Visual */}
            <div
              className={`bg-gradient-to-br ${getCardColor(card.brand || "")} rounded-2xl p-8 mb-4 h-48 flex flex-col justify-between transform group-hover:scale-105 transition-transform duration-300 shadow-2xl`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-white/70 uppercase tracking-wider">Card Number</p>
                  <p className="text-2xl font-mono tracking-widest mt-2">
                    •••• •••• •••• {card.last4}
                  </p>
                </div>
                <span className="text-2xl font-bold">{card.brand?.toUpperCase()}</span>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-white/70 uppercase">Cardholder</p>
                  <p className="text-lg font-semibold">{card.cardholderName}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/70 uppercase">Expires</p>
                  <p className="text-lg font-semibold">
                    {card.expiryMonth}/{card.expiryYear}
                  </p>
                </div>
              </div>
            </div>

            {/* Card Info */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-400">Status</p>
                    <p className={`font-semibold ${card.status === "active" ? "text-green-400" : "text-red-400"}`}>
                      {card.status?.toUpperCase()}
                    </p>
                  </div>
                  {card.isDefault && (
                    <div className="flex items-center gap-2 bg-yellow-500/20 px-3 py-1 rounded-full">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-yellow-300">Default</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  {card.status === "active" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-red-500/30 text-red-300 hover:bg-red-500/10"
                      onClick={() => blockCardMutation.mutate({ cardId: card.cardId })}
                    >
                      <Lock className="w-4 h-4 mr-1" /> Block
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-green-500/30 text-green-300 hover:bg-green-500/10"
                      onClick={() => unblockCardMutation.mutate({ cardId: card.cardId })}
                    >
                      <Unlock className="w-4 h-4 mr-1" /> Unblock
                    </Button>
                  )}

                  {!card.isDefault && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-yellow-500/30 text-yellow-300 hover:bg-yellow-500/10"
                      onClick={() => setDefaultCardMutation.mutate({ cardId: card.cardId })}
                    >
                      <Star className="w-4 h-4 mr-1" /> Default
                    </Button>
                  )}

                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-gray-500/30 text-gray-300 hover:bg-gray-500/10"
                    onClick={() => deleteCardMutation.mutate({ cardId: card.cardId })}
                  >
                    <Trash2 className="w-4 h-4 mr-1" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {!cards?.data || cards.data.length === 0 ? (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="w-20 h-32 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl mb-4 opacity-50"></div>
            <h3 className="text-xl font-semibold mb-2">No Cards Yet</h3>
            <p className="text-gray-400 mb-6">Add your first card to start making payments</p>
            <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
              <Plus className="w-4 h-4 mr-2" /> Add Card
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {/* Card Limits Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Card Limits & Settings</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: "Daily Limit", value: "$5,000", icon: "📊" },
            { label: "Monthly Limit", value: "$50,000", icon: "📈" },
            { label: "Transaction Limit", value: "$10,000", icon: "💳" },
          ].map((limit, idx) => (
            <Card key={idx} className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-300">{limit.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{limit.value}</p>
                <Button variant="outline" className="w-full mt-4 border-white/20 text-white hover:bg-white/10">
                  Edit
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
