import { z } from 'zod';
import { protectedProcedure, router } from '../_core/trpc';
import { AccountService } from '../services/account.service';
import { AuditService } from '../services/audit.service';
import { TRPCError } from '@trpc/server';

export const accountRouter = router({
  /**
   * Create a new account
   */
  create: protectedProcedure
    .input(
      z.object({
        accountType: z.enum(['checking', 'savings', 'money_market', 'investment']),
        currency: z.string().optional(),
        accountName: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const account = await AccountService.createAccount(ctx.user._id.toString(), {
          accountType: input.accountType,
          currency: input.currency,
          accountName: input.accountName,
        });

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'ACCOUNT_CREATED',
          entity: 'ACCOUNT',
          entityId: account._id.toString(),
          changesAfter: {
            accountType: input.accountType,
            currency: input.currency,
          },
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          data: {
            accountId: account._id.toString(),
            accountNumber: account.accountNumber,
            accountType: account.accountType,
            status: account.status,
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
   * Get all user accounts
   */
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      if (!ctx.user) throw new Error('User not authenticated');

      const accounts = await AccountService.getUserAccounts(ctx.user._id.toString());

      return {
        success: true,
        data: accounts.map((acc) => ({
          accountId: acc._id.toString(),
          accountNumber: `****${acc.accountNumber?.slice(-4) || 'XXXX'}`,
          accountType: acc.accountType,
          balance: acc.balance,
          currency: acc.currency,
          status: acc.status,
          createdAt: acc.createdAt,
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
   * Get account details
   */
  get: protectedProcedure
    .input(z.object({ accountId: z.string() }))
    .query(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const account = await AccountService.getAccount(input.accountId);

        if (!account || account.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        return {
          success: true,
          data: {
            accountId: account._id.toString(),
            accountNumber: account.accountNumber,
            accountType: account.accountType,
            balance: account.balance,
            currency: account.currency,
            status: account.status,
            createdAt: account.createdAt,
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
   * Close an account
   */
  close: protectedProcedure
    .input(z.object({ accountId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const account = await AccountService.getAccount(input.accountId);

        if (!account || account.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        await AccountService.closeAccount(input.accountId);

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'ACCOUNT_CLOSED',
          entity: 'ACCOUNT',
          entityId: input.accountId,
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          message: 'Account closed successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Freeze an account
   */
  freeze: protectedProcedure
    .input(z.object({ accountId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const account = await AccountService.getAccount(input.accountId);

        if (!account || account.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        await AccountService.freezeAccount(input.accountId);

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'ACCOUNT_FROZEN',
          entity: 'ACCOUNT',
          entityId: input.accountId,
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          message: 'Account frozen successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Unfreeze an account
   */
  unfreeze: protectedProcedure
    .input(z.object({ accountId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const account = await AccountService.getAccount(input.accountId);

        if (!account || account.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        await AccountService.unfreezeAccount(input.accountId);

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'ACCOUNT_UNFROZEN',
          entity: 'ACCOUNT',
          entityId: input.accountId,
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          message: 'Account unfrozen successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),
});
