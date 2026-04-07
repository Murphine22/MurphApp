import { z } from 'zod';
import { protectedProcedure, router } from '../_core/trpc';
import { UserDB } from '../db/mongodb';
import { AuditService } from '../services/audit.service';
import { TRPCError } from '@trpc/server';

/**
 * Admin-only procedure - checks if user has admin role
 */
const adminProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (!ctx.user || ctx.user.role !== 'admin') {
    throw new TRPCError({
      code: 'FORBIDDEN',
      message: 'Admin access required',
    });
  }
  return next({ ctx });
});

export const adminRouter = router({
  /**
   * Get all users (admin only)
   */
  users: router({
    list: adminProcedure.query(async ({ ctx }) => {
      try {
        const users = await UserDB.find({});

        return {
          success: true,
          data: users.map((user) => ({
            userId: user._id.toString(),
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
            status: user.status,
            kycStatus: user.kycStatus,
            createdAt: user.createdAt,
            lastSignedIn: user.lastSignedIn,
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
     * Get user details (admin only)
     */
    get: adminProcedure
      .input(z.object({ userId: z.string() }))
      .query(async ({ input, ctx }) => {
        try {
          const user = await UserDB.findById(input.userId);
          if (!user) throw new Error('User not found');

          return {
            success: true,
            data: {
              userId: user._id.toString(),
              email: user.email,
              firstName: user.firstName,
              lastName: user.lastName,
              phoneNumber: user.phoneNumber,
              role: user.role,
              status: user.status,
              kycStatus: user.kycStatus,
              kycVerificationLevel: user.kycVerificationLevel,
              addressVerified: user.addressVerified,
              createdAt: user.createdAt,
              lastSignedIn: user.lastSignedIn,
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
     * Suspend user (admin only)
     */
    suspend: adminProcedure
      .input(z.object({ userId: z.string(), reason: z.string().optional() }))
      .mutation(async ({ input, ctx }) => {
        try {
          if (!ctx.user) throw new Error('User not authenticated');

          const user = await UserDB.findById(input.userId);
          if (!user) throw new Error('User not found');

          await UserDB.update(input.userId, { status: 'suspended' });

          await AuditService.logAction({
            userId: ctx.user._id.toString(),
            action: 'USER_SUSPENDED',
            entity: 'USER',
            entityId: input.userId,
            changesAfter: { reason: input.reason },
            ipAddress: ctx.req.ip,
            userAgent: ctx.req.get('user-agent'),
          });

          return {
            success: true,
            message: `User ${user.email} suspended successfully`,
          };
        } catch (error: any) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: error.message,
          });
        }
      }),

    /**
     * Activate user (admin only)
     */
    activate: adminProcedure
      .input(z.object({ userId: z.string() }))
      .mutation(async ({ input, ctx }) => {
        try {
          if (!ctx.user) throw new Error('User not authenticated');

          const user = await UserDB.findById(input.userId);
          if (!user) throw new Error('User not found');

          await UserDB.update(input.userId, { status: 'active' });

          await AuditService.logAction({
            userId: ctx.user._id.toString(),
            action: 'USER_ACTIVATED',
            entity: 'USER',
            entityId: input.userId,
            ipAddress: ctx.req.ip,
            userAgent: ctx.req.get('user-agent'),
          });

          return {
            success: true,
            message: `User ${user.email} activated successfully`,
          };
        } catch (error: any) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: error.message,
          });
        }
      }),

    /**
     * Update user KYC status (admin only)
     */
    updateKYC: adminProcedure
      .input(
        z.object({
          userId: z.string(),
          kycStatus: z.enum(['pending', 'verified', 'rejected']),
          kycVerificationLevel: z.enum(['level1', 'level2', 'level3']).optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          if (!ctx.user) throw new Error('User not authenticated');

          const user = await UserDB.findById(input.userId);
          if (!user) throw new Error('User not found');

          const updateData: any = { kycStatus: input.kycStatus };
          if (input.kycVerificationLevel) {
            updateData.kycVerificationLevel = input.kycVerificationLevel;
          }

          await UserDB.update(input.userId, updateData);

          await AuditService.logAction({
            userId: ctx.user._id.toString(),
            action: 'USER_KYC_UPDATED',
            entity: 'USER',
            entityId: input.userId,
            changesAfter: updateData,
            ipAddress: ctx.req.ip,
            userAgent: ctx.req.get('user-agent'),
          });

          return {
            success: true,
            message: `KYC status updated for ${user.email}`,
          };
        } catch (error: any) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: error.message,
          });
        }
      }),

    /**
     * Promote user to admin (admin only)
     */
    promoteToAdmin: adminProcedure
      .input(z.object({ userId: z.string() }))
      .mutation(async ({ input, ctx }) => {
        try {
          if (!ctx.user) throw new Error('User not authenticated');

          const user = await UserDB.findById(input.userId);
          if (!user) throw new Error('User not found');

          await UserDB.update(input.userId, { role: 'admin' });

          await AuditService.logSecurityEvent(
            ctx.user._id.toString(),
            'USER_PROMOTED_TO_ADMIN',
            { promotedUserId: input.userId },
            ctx.req.ip,
            ctx.req.get('user-agent')
          );

          return {
            success: true,
            message: `User ${user.email} promoted to admin`,
          };
        } catch (error: any) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: error.message,
          });
        }
      }),

    /**
     * Demote admin to user (admin only)
     */
    demoteToUser: adminProcedure
      .input(z.object({ userId: z.string() }))
      .mutation(async ({ input, ctx }) => {
        try {
          if (!ctx.user) throw new Error('User not authenticated');

          const user = await UserDB.findById(input.userId);
          if (!user) throw new Error('User not found');

          await UserDB.update(input.userId, { role: 'user' });

          await AuditService.logSecurityEvent(
            ctx.user._id.toString(),
            'ADMIN_DEMOTED_TO_USER',
            { demotedUserId: input.userId },
            ctx.req.ip,
            ctx.req.get('user-agent')
          );

          return {
            success: true,
            message: `Admin ${user.email} demoted to user`,
          };
        } catch (error: any) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: error.message,
          });
        }
      }),
  }),

  /**
   * System statistics (admin only)
   */
  stats: adminProcedure.query(async ({ ctx }) => {
    try {
      const totalUsers = await UserDB.countDocuments({});
      const activeUsers = await UserDB.countDocuments({ status: 'active' });
      const suspendedUsers = await UserDB.countDocuments({ status: 'suspended' });
      const verifiedUsers = await UserDB.countDocuments({ kycStatus: 'verified' });
      const adminUsers = await UserDB.countDocuments({ role: 'admin' });

      return {
        success: true,
        data: {
          totalUsers,
          activeUsers,
          suspendedUsers,
          verifiedUsers,
          adminUsers,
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
   * System audit logs (admin only)
   */
  auditLogs: adminProcedure
    .input(
      z.object({
        limit: z.number().optional(),
        offset: z.number().optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      try {
        const limit = input.limit || 50;
        const offset = input.offset || 0;

        const logs = await AuditService.getLogs(limit, offset);

        return {
          success: true,
          data: logs,
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message,
        });
      }
    }),
});
