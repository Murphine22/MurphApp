import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { ArrowRight, AlertCircle } from 'lucide-react';

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  accounts?: any[];
}

export default function TransferModal({ isOpen, onClose, onSuccess, accounts = [] }: TransferModalProps) {
  const [step, setStep] = useState<'form' | 'confirmation' | 'success'>('form');
  const [formData, setFormData] = useState({
    fromAccountId: '',
    toAccountId: '',
    amount: '',
    description: '',
  });
  const [calculatedFee, setCalculatedFee] = useState(0);

  const transferMutation = trpc.transactions.transfer.useMutation({
    onSuccess: () => {
      toast.success('Transfer completed successfully!');
      setStep('success');
      setTimeout(() => {
        onClose();
        onSuccess?.();
        resetForm();
      }, 2000);
    },
    onError: (error) => {
      toast.error(error.message || 'Transfer failed');
    },
  });

  const resetForm = () => {
    setFormData({
      fromAccountId: '',
      toAccountId: '',
      amount: '',
      description: '',
    });
    setStep('form');
    setCalculatedFee(0);
  };

  const calculateFee = (amount: string) => {
    const num = parseFloat(amount) || 0;
    // Calculate 1% fee with minimum $1
    const fee = Math.max(num * 0.01, 1);
    setCalculatedFee(fee);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData({ ...formData, amount: value });
    calculateFee(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fromAccountId || !formData.toAccountId || !formData.amount) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (formData.fromAccountId === formData.toAccountId) {
      toast.error('Cannot transfer to the same account');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (amount <= 0) {
      toast.error('Amount must be greater than 0');
      return;
    }

    setStep('confirmation');
  };

  const handleConfirm = () => {
    transferMutation.mutate({
      fromAccountId: formData.fromAccountId,
      toAccountId: formData.toAccountId,
      amount: formData.amount,
      description: formData.description,
    });
  };

  const fromAccount = accounts?.find((a) => a._id === formData.fromAccountId);
  const toAccount = accounts?.find((a) => a._id === formData.toAccountId);
  const total = (parseFloat(formData.amount) || 0) + calculatedFee;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md bg-gradient-to-br from-slate-900 to-slate-800 border-white/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white">Transfer Money</DialogTitle>
          <DialogDescription className="text-gray-400">
            Send money between your accounts
          </DialogDescription>
        </DialogHeader>

        {step === 'form' && (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* From Account */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">From Account</label>
              <select
                value={formData.fromAccountId}
                onChange={(e) => setFormData({ ...formData, fromAccountId: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                <option value="">Select account</option>
                {accounts?.map((acc) => (
                  <option key={acc._id} value={acc._id}>
                    {acc.accountName} - ${acc.balance || 0}
                  </option>
                ))}
              </select>
            </div>

            {/* To Account */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">To Account</label>
              <select
                value={formData.toAccountId}
                onChange={(e) => setFormData({ ...formData, toAccountId: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                <option value="">Select account</option>
                {accounts?.map((acc) => (
                  <option key={acc._id} value={acc._id}>
                    {acc.accountName} - ${acc.balance || 0}
                  </option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-2 text-gray-400">$</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.amount}
                  onChange={handleAmountChange}
                  placeholder="0.00"
                  className="w-full pl-8 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description (Optional)</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="e.g., Monthly savings"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Fee Info */}
            {formData.amount && (
              <Card className="bg-white/5 border-white/10">
                <CardContent className="pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Amount:</span>
                    <span className="text-white font-semibold">${parseFloat(formData.amount).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Transfer Fee (1%):</span>
                    <span className="text-white font-semibold">${calculatedFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-white/10 pt-2 flex justify-between">
                    <span className="text-white font-semibold">Total:</span>
                    <span className="text-purple-400 font-bold">${total.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-white/20 text-white hover:bg-white/10"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              >
                Continue
              </Button>
            </div>
          </form>
        )}

        {step === 'confirmation' && (
          <div className="space-y-6">
            {/* Transfer Summary */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-400">From</p>
                  <p className="font-semibold text-white">{fromAccount?.accountName}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-purple-400 mx-4" />
                <div className="flex-1 text-right">
                  <p className="text-sm text-gray-400">To</p>
                  <p className="font-semibold text-white">{toAccount?.accountName}</p>
                </div>
              </div>

              <Card className="bg-white/5 border-white/10">
                <CardContent className="pt-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Amount:</span>
                    <span className="text-white font-semibold">${parseFloat(formData.amount).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Fee:</span>
                    <span className="text-white font-semibold">${calculatedFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex justify-between">
                    <span className="text-white font-semibold">Total Debit:</span>
                    <span className="text-purple-400 font-bold text-lg">${total.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>

              {formData.description && (
                <div className="bg-white/5 p-3 rounded-lg">
                  <p className="text-sm text-gray-400">Description</p>
                  <p className="text-white">{formData.description}</p>
                </div>
              )}

              <div className="flex items-start gap-3 bg-blue-500/10 border border-blue-500/30 p-3 rounded-lg">
                <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-300">
                  Please review the details carefully. This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-white/20 text-white hover:bg-white/10"
                onClick={() => setStep('form')}
              >
                Back
              </Button>
              <Button
                className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                onClick={handleConfirm}
                disabled={transferMutation.isPending}
              >
                {transferMutation.isPending ? 'Processing...' : 'Confirm Transfer'}
              </Button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="space-y-6 text-center py-6">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Transfer Successful!</h3>
              <p className="text-gray-400">
                ${parseFloat(formData.amount).toFixed(2)} has been transferred successfully
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
