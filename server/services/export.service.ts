import { ITransaction } from '../db/schemas';
import { Parser } from 'json2csv';
import PDFDocument from 'pdfkit';

export class ExportService {
  /**
   * Export transactions to CSV
   */
  static async exportToCSV(transactions: ITransaction[]): Promise<string> {
    try {
      const data = transactions.map((txn) => ({
        'Transaction ID': txn._id.toString(),
        'Date': new Date(txn.createdAt).toLocaleString(),
        'Type': txn.type,
        'Amount': txn.amount,
        'Currency': txn.currency || 'USD',
        'Fee': txn.fee || '0',
        'Status': txn.status,
        'From Account': txn.fromAccountId?.toString() || 'N/A',
        'To Account': txn.toAccountId?.toString() || 'N/A',
        'Recipient': txn.recipientName || 'N/A',
        'Description': txn.description || 'N/A',
      }));

      const parser = new Parser();
      return parser.parse(data);
    } catch (error: any) {
      throw new Error(`Failed to export to CSV: ${error.message}`);
    }
  }

  /**
   * Export transactions to PDF
   */
  static async exportToPDF(transactions: ITransaction[], userName: string): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({
          size: 'A4',
          margin: 40,
          bufferPages: true,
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
        doc.fontSize(20).font('Helvetica-Bold').text('MurphApp', { align: 'center' });
        doc.fontSize(10).font('Helvetica').text('Transaction History Report', { align: 'center' });
        doc.moveDown(0.5);
        doc.strokeColor('#8b5cf6').lineWidth(2).moveTo(40, doc.y).lineTo(555, doc.y).stroke();
        doc.moveDown(1);

        // Report Info
        doc.fontSize(10).font('Helvetica');
        doc.text(`User: ${userName}`, 40, doc.y);
        doc.text(`Generated: ${new Date().toLocaleString()}`, 40, doc.y);
        doc.text(`Total Transactions: ${transactions.length}`, 40, doc.y);
        doc.moveDown(1);

        // Summary Statistics
        const totalAmount = transactions.reduce((sum, txn) => sum + parseFloat(txn.amount), 0);
        const totalFees = transactions.reduce((sum, txn) => sum + parseFloat(txn.fee || '0'), 0);

        doc.fontSize(11).font('Helvetica-Bold').text('Summary', 40, doc.y);
        doc.fontSize(10).font('Helvetica');
        doc.text(`Total Amount: $${totalAmount.toFixed(2)}`, 40, doc.y);
        doc.text(`Total Fees: $${totalFees.toFixed(2)}`, 40, doc.y);
        doc.moveDown(1);

        // Table Header
        const tableTop = doc.y;
        const col1 = 40;
        const col2 = 120;
        const col3 = 180;
        const col4 = 240;
        const col5 = 300;
        const col6 = 380;
        const col7 = 480;

        doc.fontSize(9).font('Helvetica-Bold');
        doc.text('Date', col1, tableTop);
        doc.text('Type', col2, tableTop);
        doc.text('Amount', col3, tableTop);
        doc.text('Fee', col4, tableTop);
        doc.text('Status', col5, tableTop);
        doc.text('Recipient', col6, tableTop);
        doc.text('Description', col7, tableTop);

        // Draw line under header
        doc.strokeColor('#cccccc').lineWidth(0.5);
        doc.moveTo(40, tableTop + 15).lineTo(555, tableTop + 15).stroke();

        // Table Rows
        let yPosition = tableTop + 25;
        const pageHeight = doc.page.height;
        const bottomMargin = 40;

        doc.fontSize(8).font('Helvetica');

        for (const txn of transactions) {
          // Check if we need a new page
          if (yPosition > pageHeight - bottomMargin) {
            doc.addPage();
            yPosition = 40;
            // Repeat header on new page
            doc.fontSize(9).font('Helvetica-Bold');
            doc.text('Date', col1, yPosition);
            doc.text('Type', col2, yPosition);
            doc.text('Amount', col3, yPosition);
            doc.text('Fee', col4, yPosition);
            doc.text('Status', col5, yPosition);
            doc.text('Recipient', col6, yPosition);
            doc.text('Description', col7, yPosition);
            doc.strokeColor('#cccccc').lineWidth(0.5);
            doc.moveTo(40, yPosition + 15).lineTo(555, yPosition + 15).stroke();
            yPosition += 25;
            doc.fontSize(8).font('Helvetica');
          }

          const date = new Date(txn.createdAt).toLocaleDateString();
          const type = txn.type;
          const amount = `$${parseFloat(txn.amount).toFixed(2)}`;
          const fee = `$${parseFloat(txn.fee || '0').toFixed(2)}`;
          const status = txn.status;
          const recipient = txn.recipientName || 'N/A';
          const description = (txn.description || 'N/A').substring(0, 20);

          doc.text(date, col1, yPosition);
          doc.text(type, col2, yPosition);
          doc.text(amount, col3, yPosition);
          doc.text(fee, col4, yPosition);
          doc.text(status, col5, yPosition);
          doc.text(recipient, col6, yPosition);
          doc.text(description, col7, yPosition);

          yPosition += 15;
        }

        // Footer
        doc.moveDown(2);
        doc.strokeColor('#cccccc').lineWidth(0.5);
        doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
        doc.moveDown(0.5);

        doc.fontSize(8).font('Helvetica').fillColor('#666666');
        doc.text('This report is generated by MurphApp. For support, contact: support@murphapp.com', {
          align: 'center',
        });

        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }
}
