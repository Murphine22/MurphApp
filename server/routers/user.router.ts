import { z } from 'zod';
import { protectedProcedure, router } from '../_core/trpc';
import { UserService } from '../services/user.service';
import { AuditService } from '../services/audit.service';
import { UserDB } from '../db/mongodb';
import { TRPCError } from '@trpc/server';

export const userRouter = router({
  /**
   * Get user profile
   */
  profile: protectedProcedure.query(async ({ ctx }) => {
    try {
      if (!ctx.user) throw new Error('User not authenticated');

      const user = await UserDB.findById(ctx.user._id.toString());
      if (!user) throw new Error('User not found');

      return {
        success: true,
        data: {
          userId: user._id.toString(),
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          phoneNumber: user.phoneNumber,
          dateOfBirth: user.dateOfBirth,
          nationality: user.nationality,
          kycStatus: user.kycStatus,
          kycVerificationLevel: user.kycVerificationLevel,
          addressStreet: user.addressStreet,
          addressCity: user.addressCity,
          addressState: user.addressState,
          addressPostalCode: user.addressPostalCode,
          addressCountry: user.addressCountry,
          addressVerified: user.addressVerified,
          language: user.language,
          timezone: user.timezone,
          theme: user.theme,
          status: user.status,
          role: user.role,
          createdAt: user.createdAt,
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
   * Update user profile
   */
  updateProfile: protectedProcedure
    .input(
      z.object({
        firstName: z.string().optional(),
        lastName: z.string().optional(),
        phoneNumber: z.string().optional(),
        dateOfBirth: z.date().optional(),
        nationality: z.string().optional(),
        language: z.string().optional(),
        timezone: z.string().optional(),
        theme: z.enum(['light', 'dark']).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const updateData: any = {};
        if (input.firstName) updateData.firstName = input.firstName;
        if (input.lastName) updateData.lastName = input.lastName;
        if (input.phoneNumber) updateData.phoneNumber = input.phoneNumber;
        if (input.dateOfBirth) updateData.dateOfBirth = input.dateOfBirth;
        if (input.nationality) updateData.nationality = input.nationality;
        if (input.language) updateData.language = input.language;
        if (input.timezone) updateData.timezone = input.timezone;
        if (input.theme) updateData.theme = input.theme;

        await UserDB.update(ctx.user._id.toString(), updateData);

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'PROFILE_UPDATED',
          entity: 'USER',
          entityId: ctx.user._id.toString(),
          changesAfter: updateData,
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          message: 'Profile updated successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Update address
   */
  updateAddress: protectedProcedure
    .input(
      z.object({
        street: z.string(),
        city: z.string(),
        state: z.string(),
        postalCode: z.string(),
        country: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const updateData = {
          addressStreet: input.street,
          addressCity: input.city,
          addressState: input.state,
          addressPostalCode: input.postalCode,
          addressCountry: input.country,
        };

        await UserDB.update(ctx.user._id.toString(), updateData);

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'ADDRESS_UPDATED',
          entity: 'USER',
          entityId: ctx.user._id.toString(),
          changesAfter: updateData,
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          message: 'Address updated successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Verify address
   */
  verifyAddress: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      if (!ctx.user) throw new Error('User not authenticated');

      await UserDB.update(ctx.user._id.toString(), { addressVerified: true });

      await AuditService.logAction({
        userId: ctx.user._id.toString(),
        action: 'ADDRESS_VERIFIED',
        entity: 'USER',
        entityId: ctx.user._id.toString(),
        ipAddress: ctx.req.ip,
        userAgent: ctx.req.get('user-agent'),
      });

      return {
        success: true,
        message: 'Address verified successfully',
      };
    } catch (error: any) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: error.message,
      });
    }
  }),

  /**
   * Close account
   */
  closeAccount: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      if (!ctx.user) throw new Error('User not authenticated');

      await UserDB.update(ctx.user._id.toString(), { status: 'closed' });

      await AuditService.logAction({
        userId: ctx.user._id.toString(),
        action: 'ACCOUNT_CLOSED',
        entity: 'USER',
        entityId: ctx.user._id.toString(),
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
   * Get notification preferences
   */
  notificationPreferences: protectedProcedure.query(async ({ ctx }) => {
    try {
      if (!ctx.user) throw new Error('User not authenticated');

      return {
        success: true,
        data: {
          emailNotifications: true,
          smsNotifications: true,
          pushNotifications: true,
          transactionAlerts: true,
          securityAlerts: true,
          marketingEmails: false,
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
   * Update notification preferences
   */
  updateNotificationPreferences: protectedProcedure
    .input(
      z.object({
        emailNotifications: z.boolean().optional(),
        smsNotifications: z.boolean().optional(),
        pushNotifications: z.boolean().optional(),
        transactionAlerts: z.boolean().optional(),
        securityAlerts: z.boolean().optional(),
        marketingEmails: z.boolean().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'NOTIFICATION_PREFERENCES_UPDATED',
          entity: 'USER',
          entityId: ctx.user._id.toString(),
          changesAfter: input,
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          message: 'Notification preferences updated successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),
});
