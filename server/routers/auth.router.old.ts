import { z } from 'zod';
import { publicProcedure, protectedProcedure, router } from '../_core/trpc';
import { AuthService } from '../services/auth.service';
import { AuditService } from '../services/audit.service';
import { UserDB } from '../db/mongodb';
import { TRPCError } from '@trpc/server';

export const authRouter = router({
  /**
   * Register a new user
   */
  register: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string().min(8),
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        phoneNumber: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const user = await AuthService.registerUser({
          email: input.email,
          password: input.password,
          firstName: input.firstName,
          lastName: input.lastName,
          phoneNumber: input.phoneNumber,
        });

        await AuditService.logAction({
          userId: user._id.toString(),
          action: 'USER_REGISTERED',
          entity: 'USER',
          entityId: user._id.toString(),
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          data: {
            userId: user._id.toString(),
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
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
   * Login user
   */
  login: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const user = await AuthService.authenticateUser(input.email, input.password);

        await AuditService.logLogin(user._id.toString(), ctx.req.ip, ctx.req.get('user-agent'));

        return {
          success: true,
          data: {
            userId: user._id.toString(),
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
            mfaEnabled: false,
          },
        };
      } catch (error: any) {
        await AuditService.logFailedLogin(input.email, ctx.req.ip, ctx.req.get('user-agent'));
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'Invalid email or password',
        });
      }
    }),

  /**
   * Change password
   */
  changePassword: protectedProcedure
    .input(
      z.object({
        currentPassword: z.string(),
        newPassword: z.string().min(8),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) {
          throw new Error('User not authenticated');
        }

        const user = await UserDB.findById(ctx.user._id.toString());
        if (!user) {
          throw new Error('User not found');
        }

        await AuthService.updatePassword(user._id.toString(), input.newPassword);

        await AuditService.logAction({
          userId: user._id.toString(),
          action: 'PASSWORD_CHANGED',
          entity: 'USER',
          entityId: user._id.toString(),
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          message: 'Password changed successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Enable MFA
   */
  enableMFA: protectedProcedure
    .input(
      z.object({
        method: z.enum(['totp', 'sms', 'email']),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) {
          throw new Error('User not authenticated');
        }

        const secret = AuthService.generateMFASecret();

        await AuthService.enableMFA(ctx.user._id.toString(), input.method, secret);

        await AuditService.logSecurityEvent(
          ctx.user._id.toString(),
          'MFA_ENABLED',
          { method: input.method },
          ctx.req.ip,
          ctx.req.get('user-agent')
        );

        return {
          success: true,
          data: {
            secret,
            method: input.method,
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
   * Disable MFA
   */
  disableMFA: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      if (!ctx.user) {
        throw new Error('User not authenticated');
      }

      await AuthService.disableMFA(ctx.user._id.toString());

      await AuditService.logSecurityEvent(
        ctx.user._id.toString(),
        'MFA_DISABLED',
        {},
        ctx.req.ip,
        ctx.req.get('user-agent')
      );

      return {
        success: true,
        message: 'MFA disabled successfully',
      };
    } catch (error: any) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: error.message,
      });
    }
  }),

  /**
   * Get current user
   */
  me: protectedProcedure.query(async ({ ctx }) => {
    if (!ctx.user) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'Not authenticated',
      });
    }

    return {
      id: ctx.user._id.toString(),
      email: ctx.user.email,
      firstName: ctx.user.firstName,
      lastName: ctx.user.lastName,
      role: ctx.user.role,
      status: ctx.user.status,
    };
  }),
});
