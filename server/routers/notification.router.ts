import { protectedProcedure, router } from '../_core/trpc';
import { z } from 'zod';
import { NotificationService } from '../services/notification.service';
import { TRPCError } from '@trpc/server';

export const notificationRouter = router({
  /**
   * Get all notifications for current user
   */
  getNotifications: protectedProcedure
    .input(z.object({
      unreadOnly: z.boolean().default(false),
    }).optional())
    .query(({ input, ctx }) => {
      try {
        const notifications = NotificationService.getNotifications(
          ctx.user._id.toString(),
          input?.unreadOnly || false
        );

        return {
          success: true,
          notifications,
          unreadCount: notifications.filter(n => !n.read).length,
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message || 'Failed to fetch notifications',
        });
      }
    }),

  /**
   * Mark notification as read
   */
  markAsRead: protectedProcedure
    .input(z.object({
      notificationId: z.string(),
    }))
    .mutation(({ input, ctx }) => {
      try {
        const success = NotificationService.markAsRead(
          ctx.user._id.toString(),
          input.notificationId
        );

        if (!success) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'Notification not found',
          });
        }

        return { success: true };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message || 'Failed to mark notification as read',
        });
      }
    }),

  /**
   * Mark all notifications as read
   */
  markAllAsRead: protectedProcedure
    .mutation(({ ctx }) => {
      try {
        NotificationService.markAllAsRead(ctx.user._id.toString());
        return { success: true };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message || 'Failed to mark all notifications as read',
        });
      }
    }),

  /**
   * Delete notification
   */
  deleteNotification: protectedProcedure
    .input(z.object({
      notificationId: z.string(),
    }))
    .mutation(({ input, ctx }) => {
      try {
        const success = NotificationService.deleteNotification(
          ctx.user._id.toString(),
          input.notificationId
        );

        if (!success) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'Notification not found',
          });
        }

        return { success: true };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message || 'Failed to delete notification',
        });
      }
    }),

  /**
   * Get unread notification count
   */
  getUnreadCount: protectedProcedure
    .query(({ ctx }) => {
      try {
        const notifications = NotificationService.getNotifications(
          ctx.user._id.toString(),
          true
        );

        return {
          success: true,
          unreadCount: notifications.length,
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message || 'Failed to get unread count',
        });
      }
    }),
});
