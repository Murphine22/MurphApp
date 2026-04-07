import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Download, FileText, File } from 'lucide-react';

interface TransactionExportProps {
  onExport?: (data: { format: string; startDate?: Date; endDate?: Date }) => void;
}

export function TransactionExport({ onExport }: TransactionExportProps) {
  const [showDialog, setShowDialog] = useState(false);
  const [format, setFormat] = useState<'csv' | 'pdf'>('csv');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    try {
      setIsExporting(true);

      const exportData = {
        format,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
      };

      // Call the callback or API
      if (onExport) {
        onExport(exportData);
      }

      // Simulate download
      const mockData = format === 'csv' 
        ? 'Date,Type,Amount,Fee,Status\n2026-03-30,Transfer,1000.00,10.00,Completed'
        : 'PDF Export Data';

      const blob = new Blob([mockData], { type: format === 'csv' ? 'text/csv' : 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `transactions-${new Date().toISOString().split('T')[0]}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast.success(`Transactions exported as ${format.toUpperCase()}`);
      setShowDialog(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to export transactions');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <Button
        onClick={() => setShowDialog(true)}
        variant="outline"
        className="flex items-center gap-2"
      >
        <Download className="h-4 w-4" />
        Export
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export Transactions</DialogTitle>
            <DialogDescription>
              Download your transaction history in CSV or PDF format
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Format Selection */}
            <div>
              <Label className="text-sm font-medium mb-3 block">Export Format</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setFormat('csv')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    format === 'csv'
                      ? 'border-purple-600 bg-purple-50 dark:bg-purple-900'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                  }`}
                >
                  <FileText className="h-6 w-6 mx-auto mb-2" />
                  <p className="font-medium text-sm">CSV</p>
                  <p className="text-xs text-gray-500">Spreadsheet</p>
                </button>

                <button
                  onClick={() => setFormat('pdf')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    format === 'pdf'
                      ? 'border-purple-600 bg-purple-50 dark:bg-purple-900'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                  }`}
                >
                  <File className="h-6 w-6 mx-auto mb-2" />
                  <p className="font-medium text-sm">PDF</p>
                  <p className="text-xs text-gray-500">Report</p>
                </button>
              </div>
            </div>

            {/* Date Range */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Date Range (Optional)</Label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="start-date" className="text-xs text-gray-600 dark:text-gray-400">
                    Start Date
                  </Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="end-date" className="text-xs text-gray-600 dark:text-gray-400">
                    End Date
                  </Label>
                  <Input
                    id="end-date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-xs text-blue-700 dark:text-blue-300">
                {format === 'csv'
                  ? 'CSV files can be opened in Excel, Google Sheets, or any spreadsheet application.'
                  : 'PDF files include a summary and detailed transaction report.'}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={() => setShowDialog(false)}
                variant="outline"
                className="flex-1"
                disabled={isExporting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleExport}
                className="flex-1"
                disabled={isExporting}
              >
                {isExporting ? 'Exporting...' : 'Export'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
