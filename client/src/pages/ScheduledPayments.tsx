import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { SchedulePaymentModal } from '@/components/SchedulePaymentModal';
import { Calendar, Clock, Trash2, Edit2, Plus } from 'lucide-react';
import { toast } from 'sonner';

interface ScheduledPayment {
  id: string;
  recipientName: string;
  recipientAccount: string;
  amount: number;
  date: string;
  time: string;
  recurring: 'none' | 'daily' | 'weekly' | 'monthly';
  endDate?: string;
  description: string;
  status: 'pending' | 'completed' | 'failed';
}

export default function ScheduledPayments() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scheduledPayments, setScheduledPayments] = useState<ScheduledPayment[]>([
    {
      id: '1',
      recipientName: 'Rent Payment',
      recipientAccount: 'Landlord Account',
      amount: 1500,
      date: '2026-04-01',
      time: '09:00',
      recurring: 'monthly',
      description: 'Monthly rent',
      status: 'pending',
    },
    {
      id: '2',
      recipientName: 'Utility Bill',
      recipientAccount: 'Electric Company',
      amount: 150,
      date: '2026-04-05',
      time: '10:00',
      recurring: 'monthly',
      description: 'Electricity bill',
      status: 'pending',
    },
    {
      id: '3',
      recipientName: 'John Doe',
      recipientAccount: '****1234',
      amount: 500,
      date: '2026-03-31',
      time: '14:00',
      recurring: 'none',
      description: 'Loan repayment',
      status: 'pending',
    },
  ]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!user) {
    navigate('/');
    return null;
  }

  const handleSchedulePayment = (data: any) => {
    const newPayment: ScheduledPayment = {
      id: Date.now().toString(),
      ...data,
      status: 'pending',
    };
    setScheduledPayments([...scheduledPayments, newPayment]);
    toast.success('Payment scheduled successfully');
  };

  const handleDeletePayment = (id: string) => {
    setScheduledPayments(scheduledPayments.filter(p => p.id !== id));
    toast.success('Scheduled payment cancelled');
  };

  const handleEditPayment = (id: string) => {
    toast.info('Edit feature coming soon');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'completed':
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'failed':
        return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200';
    }
  };

  const getRecurringLabel = (recurring: string) => {
    switch (recurring) {
      case 'daily':
        return 'Daily';
      case 'weekly':
        return 'Weekly';
      case 'monthly':
        return 'Monthly';
      default:
        return 'One-time';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Scheduled Payments</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your recurring and one-time scheduled payments</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Schedule Payment
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Total Scheduled</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  ${scheduledPayments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {scheduledPayments.filter(p => p.status === 'pending').length}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Completed</p>
                <p className="text-3xl font-bold text-green-600">
                  {scheduledPayments.filter(p => p.status === 'completed').length}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Scheduled Payments List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Scheduled Payments</CardTitle>
            <CardDescription>View and manage all your scheduled transfers</CardDescription>
          </CardHeader>
          <CardContent>
            {scheduledPayments.length > 0 ? (
              <div className="space-y-4">
                {scheduledPayments.map(payment => (
                  <div
                    key={payment.id}
                    className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-gray-900 dark:text-white">{payment.recipientName}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                            {payment.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{payment.description}</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500 dark:text-gray-500 text-xs">Amount</p>
                            <p className="font-bold text-gray-900 dark:text-white">${payment.amount.toFixed(2)}</p>
                          </div>
                          <div>
                            <p className="text-gray-500 dark:text-gray-500 text-xs">Date</p>
                            <p className="font-bold text-gray-900 dark:text-white flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(payment.date).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500 dark:text-gray-500 text-xs">Time</p>
                            <p className="font-bold text-gray-900 dark:text-white flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {payment.time}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500 dark:text-gray-500 text-xs">Frequency</p>
                            <p className="font-bold text-gray-900 dark:text-white">{getRecurringLabel(payment.recurring)}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 ml-4">
                        <Button
                          onClick={() => handleEditPayment(payment.id)}
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-1"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          onClick={() => handleDeletePayment(payment.id)}
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-1 text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">No scheduled payments yet</p>
                <Button onClick={() => setIsModalOpen(true)}>Schedule Your First Payment</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Schedule Payment Modal */}
        <SchedulePaymentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSchedule={handleSchedulePayment}
        />
      </div>
    </div>
  );
}
