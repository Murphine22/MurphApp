import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import { Calendar, Clock, Repeat2, CheckCircle } from 'lucide-react';

interface SchedulePaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule?: (data: ScheduledPayment) => void;
}

interface ScheduledPayment {
  recipientName: string;
  recipientAccount: string;
  amount: number;
  date: string;
  time: string;
  recurring: 'none' | 'daily' | 'weekly' | 'monthly';
  endDate?: string;
  description: string;
}

export function SchedulePaymentModal({ isOpen, onClose, onSchedule }: SchedulePaymentModalProps) {
  const [step, setStep] = useState<'details' | 'confirmation' | 'success'>('details');
  const [formData, setFormData] = useState<ScheduledPayment>({
    recipientName: '',
    recipientAccount: '',
    amount: 0,
    date: '',
    time: '09:00',
    recurring: 'none',
    description: '',
  });

  const handleInputChange = (field: keyof ScheduledPayment, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (!formData.recipientName || !formData.recipientAccount || !formData.amount || !formData.date) {
      toast.error('Please fill in all required fields');
      return;
    }
    setStep('confirmation');
  };

  const handleConfirm = () => {
    if (onSchedule) {
      onSchedule(formData);
    }
    setStep('success');
    setTimeout(() => {
      setStep('details');
      setFormData({
        recipientName: '',
        recipientAccount: '',
        amount: 0,
        date: '',
        time: '09:00',
        recurring: 'none',
        description: '',
      });
      onClose();
    }, 2000);
  };

  const handleClose = () => {
    setStep('details');
    setFormData({
      recipientName: '',
      recipientAccount: '',
      amount: 0,
      date: '',
      time: '09:00',
      recurring: 'none',
      description: '',
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Schedule Payment</DialogTitle>
          <DialogDescription>
            {step === 'details' && 'Set up a payment for a future date'}
            {step === 'confirmation' && 'Review your scheduled payment'}
            {step === 'success' && 'Payment scheduled successfully'}
          </DialogDescription>
        </DialogHeader>

        {/* Step 1: Details */}
        {step === 'details' && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="recipient" className="text-sm font-medium">
                Recipient Name *
              </Label>
              <Input
                id="recipient"
                placeholder="John Doe"
                value={formData.recipientName}
                onChange={(e) => handleInputChange('recipientName', e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="account" className="text-sm font-medium">
                Recipient Account *
              </Label>
              <Input
                id="account"
                placeholder="Account number or email"
                value={formData.recipientAccount}
                onChange={(e) => handleInputChange('recipientAccount', e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="amount" className="text-sm font-medium">
                Amount ($) *
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={formData.amount || ''}
                onChange={(e) => handleInputChange('amount', parseFloat(e.target.value) || 0)}
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="date" className="text-sm font-medium">
                  Date *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="time" className="text-sm font-medium">
                  Time
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleInputChange('time', e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="recurring" className="text-sm font-medium">
                Recurring
              </Label>
              <Select value={formData.recurring} onValueChange={(value: any) => handleInputChange('recurring', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">One-time</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.recurring !== 'none' && (
              <div>
                <Label htmlFor="endDate" className="text-sm font-medium">
                  End Date (Optional)
                </Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate || ''}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                  className="mt-1"
                />
              </div>
            )}

            <div>
              <Label htmlFor="description" className="text-sm font-medium">
                Description (Optional)
              </Label>
              <Input
                id="description"
                placeholder="Payment for..."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={handleClose} variant="outline" className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleNext} className="flex-1">
                Review
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Confirmation */}
        {step === 'confirmation' && (
          <div className="space-y-4">
            <Card className="p-4 bg-gray-50 dark:bg-gray-800">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Recipient:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{formData.recipientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Amount:</span>
                  <span className="font-medium text-gray-900 dark:text-white">${formData.amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Date & Time:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {new Date(formData.date).toLocaleDateString()} at {formData.time}
                  </span>
                </div>
                {formData.recurring !== 'none' && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Recurring:</span>
                    <span className="font-medium text-gray-900 dark:text-white capitalize">{formData.recurring}</span>
                  </div>
                )}
                {formData.description && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Description:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{formData.description}</span>
                  </div>
                )}
              </div>
            </Card>

            <div className="bg-blue-50 dark:bg-blue-900 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-xs text-blue-700 dark:text-blue-300">
                ✓ A fee of $1.00 will be charged for this transaction
              </p>
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={() => setStep('details')} variant="outline" className="flex-1">
                Back
              </Button>
              <Button onClick={handleConfirm} className="flex-1">
                Confirm
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 'success' && (
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Payment Scheduled!</h3>
            <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
              Your payment to {formData.recipientName} for ${formData.amount.toFixed(2)} has been scheduled for {new Date(formData.date).toLocaleDateString()}
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
