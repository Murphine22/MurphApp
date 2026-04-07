import PDFDocument from 'pdfkit';
import { Readable } from 'stream';

export interface ReceiptData {
  transactionId: string;
  transactionType: 'transfer' | 'deposit' | 'withdrawal' | 'payment' | 'refund';
  amount: string;
  currency: string;
  fee: string;
  status: 'pending' | 'completed' | 'failed' | 'reversed';
  description?: string;
  fromAccount?: string;
  toAccount?: string;
  recipientName?: string;
  recipientEmail?: string;
  createdAt: Date;
  updatedAt?: Date;
  userName: string;
  userEmail: string;
}

export class ReceiptService {
  static generateReceiptPDF(data: ReceiptData): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({
          size: 'A4',
          margin: 50,
        });

        const chunks: Buffer[] = [];

        doc.on('data', (chunk: Buffer) => {
          chunks.push(chunk);
        });

        doc.on('end', () => {
          resolve(Buffer.concat(chunks));
        });

        doc.on('error', reject);

        // Header
        doc.fontSize(24).font('Helvetica-Bold').text('MurphApp', { align: 'center' });
        doc.fontSize(10).font('Helvetica').text('Advanced Fintech Solution', { align: 'center' });
        doc.moveDown(0.5);
        doc.strokeColor('#8b5cf6').lineWidth(2).moveTo(50, doc.y).lineTo(545, doc.y).stroke();
        doc.moveDown(1);

        // Receipt Title
        doc.fontSize(16).font('Helvetica-Bold').text('Transaction Receipt', { align: 'center' });
        doc.moveDown(0.5);

        // Receipt Number and Date
        doc.fontSize(10).font('Helvetica');
        doc.text(`Receipt #: ${data.transactionId.substring(0, 12).toUpperCase()}`, 50, doc.y);
        doc.text(`Date: ${new Date(data.createdAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })}`, 300, doc.y - 15);
        doc.moveDown(1.5);

        // User Information
        doc.fontSize(12).font('Helvetica-Bold').text('Account Information', 50, doc.y);
        doc.fontSize(10).font('Helvetica');
        doc.text(`Name: ${data.userName}`, 50, doc.y);
        doc.text(`Email: ${data.userEmail}`, 50, doc.y);
        doc.moveDown(1.5);

        // Transaction Details Box
        doc.fontSize(12).font('Helvetica-Bold').text('Transaction Details', 50, doc.y);
        doc.moveDown(0.5);

        // Draw box around transaction details
        const boxY = doc.y;
        doc.strokeColor('#e0e0e0').lineWidth(1);
        doc.rect(50, boxY, 495, 120).stroke();

        doc.fontSize(10).font('Helvetica');
        doc.text(`Type: ${data.transactionType.charAt(0).toUpperCase() + data.transactionType.slice(1)}`, 60, boxY + 10);
        doc.text(`Status: ${data.status.charAt(0).toUpperCase() + data.status.slice(1)}`, 300, boxY + 10);

        if (data.fromAccount) {
          doc.text(`From Account: ${data.fromAccount}`, 60, boxY + 30);
        }
        if (data.toAccount) {
          doc.text(`To Account: ${data.toAccount}`, 300, boxY + 30);
        }

        if (data.recipientName) {
          doc.text(`Recipient: ${data.recipientName}`, 60, boxY + 50);
        }
        if (data.recipientEmail) {
          doc.text(`Recipient Email: ${data.recipientEmail}`, 300, boxY + 50);
        }

        if (data.description) {
          doc.text(`Description: ${data.description}`, 60, boxY + 70);
        }

        doc.text(`Reference: ${data.transactionId.substring(0, 8).toUpperCase()}`, 60, boxY + 90);

        doc.moveDown(8);

        // Amount Details
        doc.fontSize(12).font('Helvetica-Bold').text('Amount Details', 50, doc.y);
        doc.moveDown(0.5);

        const amountBoxY = doc.y;
        doc.strokeColor('#e0e0e0').lineWidth(1);
        doc.rect(50, amountBoxY, 495, 80).stroke();

        doc.fontSize(10).font('Helvetica');
        const amount = parseFloat(data.amount);
        const fee = parseFloat(data.fee);
        const total = amount + fee;

        doc.text(`Amount: ${data.currency} ${amount.toFixed(2)}`, 60, amountBoxY + 10);
        doc.text(`Transaction Fee: ${data.currency} ${fee.toFixed(2)}`, 60, amountBoxY + 30);

        doc.fontSize(11).font('Helvetica-Bold');
        doc.text(`Total Debit: ${data.currency} ${total.toFixed(2)}`, 60, amountBoxY + 50);

        doc.moveDown(6);

        // Status Message
        const statusColor = data.status === 'completed' ? '#10b981' : data.status === 'pending' ? '#f59e0b' : '#ef4444';
        doc.fillColor(statusColor).fontSize(11).font('Helvetica-Bold');
        doc.text(`Status: ${data.status.toUpperCase()}`, { align: 'center' });

        doc.moveDown(2);

        // Footer
        doc.strokeColor('#e0e0e0').lineWidth(1).moveTo(50, doc.y).lineTo(545, doc.y).stroke();
        doc.moveDown(0.5);

        doc.fontSize(9).font('Helvetica').fillColor('#666666');
        doc.text('This is an electronically generated receipt. No signature is required.', { align: 'center' });
        doc.text('For support, contact: support@murphapp.com', { align: 'center' });
        doc.text(`Generated on: ${new Date().toLocaleString()}`, { align: 'center' });

        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }

  static async generateReceiptStream(data: ReceiptData): Promise<Readable> {
    const buffer = await this.generateReceiptPDF(data);
    const readable = new Readable();
    readable.push(buffer);
    readable.push(null);
    return readable;
  }
}
