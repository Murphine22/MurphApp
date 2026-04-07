import { z } from 'zod';
import { protectedProcedure, router } from '../_core/trpc';
import { TransactionService } from '../services/transaction.service';
import { AccountService } from '../services/account.service';
import { AuditService } from '../services/audit.service';
import { TRPCError } from '@trpc/server';

export const transactionRouter = router({
  /**
   * Create a transfer between accounts
   */
  transfer: protectedProcedure
    .input(
      z.object({
        fromAccountId: z.string(),
        toAccountId: z.string(),
        amount: z.string(),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        // Verify user owns the from account
        const fromAccount = await AccountService.getAccount(input.fromAccountId);
        if (!fromAccount || fromAccount.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        // Process transfer
        const transaction = await TransactionService.createTransaction({
          userId: ctx.user._id.toString(),
          fromAccountId: input.fromAccountId,
          toAccountId: input.toAccountId,
          type: 'transfer',
          amount: input.amount,
          currency: 'USD',
          fee: '0.00',
          description: input.description,
        });

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'TRANSFER_COMPLETED',
          entity: 'TRANSACTION',
          entityId: transaction._id.toString(),
          changesAfter: {
            amount: input.amount,
            fromAccountId: input.fromAccountId,
            toAccountId: input.toAccountId,
          },
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          data: {
            transactionId: transaction._id.toString(),
            status: transaction.status,
            amount: transaction.amount,
            fee: transaction.fee,
            createdAt: transaction.createdAt,
          },
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Get transaction history
   */
  list: protectedProcedure
    .input(
      z.object({
        accountId: z.string().optional(),
        limit: z.number().default(50),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        let transactions;

        if (input.accountId) {
          // Verify user owns the account
          const account = await AccountService.getAccount(input.accountId);
          if (!account || account.userId !== ctx.user._id.toString()) {
            throw new TRPCError({
              code: 'FORBIDDEN',
              message: 'Access denied',
            });
          }

          transactions = await TransactionService.getUserTransactions(
            ctx.user._id.toString(),
            input.limit,
            input.offset
          );
        } else {
          transactions = await TransactionService.getUserTransactions(
            ctx.user._id.toString(),
            input.limit,
            input.offset
          );
        }

        return {
          success: true,
          data: transactions.map((txn) => ({
            transactionId: txn._id.toString(),
            type: txn.type,
            amount: txn.amount,
            currency: txn.currency,
            status: txn.status,
            description: txn.description,
            fee: txn.fee,
            recipientName: txn.recipientName,
            createdAt: txn.createdAt,
            updatedAt: txn.updatedAt,
          })),
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message,
        });
      }
    }),

  /**
   * Get transaction details
   */
  get: protectedProcedure
    .input(z.object({ transactionId: z.string() }))
    .query(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const transaction = await TransactionService.getTransaction(input.transactionId);

        if (!transaction || transaction.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        return {
          success: true,
          data: {
            transactionId: transaction._id.toString(),
            type: transaction.type,
            amount: transaction.amount,
            currency: transaction.currency,
            fee: transaction.fee,
            status: transaction.status,
            description: transaction.description,
            recipientName: transaction.recipientName,
            recipientEmail: transaction.recipientEmail,
            fromAccountId: transaction.fromAccountId,
            toAccountId: transaction.toAccountId,
            createdAt: transaction.createdAt,
            updatedAt: transaction.updatedAt,
          },
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message,
        });
      }
    }),

  /**
   * Reverse a transaction
   */
  reverse: protectedProcedure
    .input(z.object({ transactionId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const transaction = await TransactionService.getTransaction(input.transactionId);
        if (!transaction || transaction.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        const reversedTransaction = await TransactionService.reverseTransaction(input.transactionId);
        if (!reversedTransaction) throw new Error('Failed to reverse transaction');

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'TRANSACTION_REVERSED',
          entity: 'TRANSACTION',
          entityId: input.transactionId,
          changesAfter: { status: 'reversed' },
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          data: {
            transactionId: reversedTransaction._id.toString(),
            status: reversedTransaction.status,
            message: 'Transaction reversed successfully',
          },
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Get transaction statistics
   */
  stats: protectedProcedure
    .input(
      z.object({
        days: z.number().default(30),
      })
    )
    .query(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const transactions = await TransactionService.getUserTransactions(
          ctx.user._id.toString(),
          1000,
          0
        );

        const now = new Date();
        const startDate = new Date(now.getTime() - input.days * 24 * 60 * 60 * 1000);

        const recentTransactions = transactions.filter((t) => t.createdAt >= startDate);

        const totalSpent = recentTransactions
          .filter((t) => t.type === 'transfer' || t.type === 'payment')
          .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        const totalReceived = recentTransactions
          .filter((t) => t.type === 'deposit')
          .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        const totalFees = recentTransactions.reduce((sum, t) => sum + parseFloat(t.fee), 0);

        const byType = recentTransactions.reduce(
          (acc, t) => {
            acc[t.type] = (acc[t.type] || 0) + 1;
            return acc;
          },
          {} as Record<string, number>
        );

        return {
          success: true,
          data: {
            totalTransactions: recentTransactions.length,
            totalSpent,
            totalReceived,
            totalFees,
            byType,
            period: `Last ${input.days} days`,
          },
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message,
        });
      }
    }),
});
