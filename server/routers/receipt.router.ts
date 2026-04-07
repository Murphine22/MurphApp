import { protectedProcedure, router } from '../_core/trpc';
import { z } from 'zod';
import { ReceiptService } from '../services/receipt.service';
import { TRPCError } from '@trpc/server';
import { TransactionDB } from '../db/mongodb';

export const receiptRouter = router({
  /**
   * Generate and download transaction receipt as PDF
   */
  generateReceipt: protectedProcedure
    .input(z.object({
      transactionId: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      try {
        // Fetch transaction
        const transaction = await TransactionDB.findById(input.transactionId);

        if (!transaction) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'Transaction not found',
          });
        }

        // Verify user owns this transaction
        if (transaction.userId.toString() !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        // Generate PDF
        const pdfBuffer = await ReceiptService.generateReceiptPDF({
          transactionId: transaction._id.toString(),
          transactionType: transaction.type as any,
          amount: transaction.amount,
          currency: transaction.currency || 'USD',
          fee: transaction.fee || '0',
          status: transaction.status as any,
          description: transaction.description,
          fromAccount: transaction.fromAccountId?.toString(),
          toAccount: transaction.toAccountId?.toString(),
          recipientName: transaction.recipientName,
          recipientEmail: transaction.recipientEmail,
          createdAt: transaction.createdAt,
          updatedAt: transaction.updatedAt,
          userName: `${ctx.user.firstName} ${ctx.user.lastName}`,
          userEmail: ctx.user.email || '',
        });

        // Convert buffer to base64 for transmission
        const base64 = pdfBuffer.toString('base64');

        return {
          success: true,
          pdf: base64,
          fileName: `receipt-${transaction._id.toString().substring(0, 8)}.pdf`,
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message || 'Failed to generate receipt',
        });
      }
    }),

  /**
   * Get receipt history for user
   */
  getReceiptHistory: protectedProcedure
    .input(z.object({
      limit: z.number().default(10),
      offset: z.number().default(0),
    }))
    .query(async ({ input, ctx }) => {
      try {
        const transactions = await TransactionDB.findByUserId(
          ctx.user._id.toString(),
          input.limit,
          input.offset
        );

        return {
          success: true,
          receipts: transactions.map((txn: any) => ({
            id: txn._id.toString(),
            type: txn.type,
            amount: txn.amount,
            date: txn.createdAt,
            status: txn.status,
            description: txn.description,
          })),
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message || 'Failed to fetch receipt history',
        });
      }
    }),
});
