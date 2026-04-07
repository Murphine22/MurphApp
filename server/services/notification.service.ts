import { AuditLogDB } from '../db/mongodb';

export type NotificationType = 'transfer' | 'card' | 'profile' | 'security' | 'account' | 'system';
export type NotificationSeverity = 'info' | 'success' | 'warning' | 'error';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  severity: NotificationSeverity;
  title: string;
  message: string;
  actionUrl?: string;
  read: boolean;
  createdAt: Date;
  expiresAt?: Date;
}

export class NotificationService {
  private static notifications: Map<string, Notification[]> = new Map();

  /**
   * Create and store a notification
   */
  static createNotification(
    userId: string,
    type: NotificationType,
    severity: NotificationSeverity,
    title: string,
    message: string,
    actionUrl?: string
  ): Notification {
    const notification: Notification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId,
      type,
      severity,
      title,
      message,
      actionUrl,
      read: false,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    };

    if (!this.notifications.has(userId)) {
      this.notifications.set(userId, []);
    }
    this.notifications.get(userId)!.push(notification);

    // Also log to audit
    AuditLogDB.create({
      userId,
      action: `notification_${type}`,
      entity: 'notification',
      entityId: notification.id,
      description: title,
      metadata: { severity, message },
    }).catch(console.error);

    return notification;
  }

  /**
   * Get notifications for user
   */
  static getNotifications(userId: string, unreadOnly = false): Notification[] {
    const userNotifications = this.notifications.get(userId) || [];
    
    if (unreadOnly) {
      return userNotifications.filter((n: Notification) => !n.read && (!n.expiresAt || n.expiresAt > new Date()));
    }

    return userNotifications.filter((n: Notification) => !n.expiresAt || n.expiresAt > new Date());
  }

  /**
   * Mark notification as read
   */
  static markAsRead(userId: string, notificationId: string): boolean {
    const userNotifications = this.notifications.get(userId);
    if (!userNotifications) return false;

    const notification = userNotifications.find((n: Notification) => n.id === notificationId);
    if (notification) {
      notification.read = true;
      return true;
    }
    return false;
  }

  /**
   * Mark all notifications as read
   */
  static markAllAsRead(userId: string): void {
    const userNotifications = this.notifications.get(userId);
    if (userNotifications) {
      userNotifications.forEach((n: Notification) => {
        n.read = true;
      });
    }
  }

  /**
   * Delete notification
   */
  static deleteNotification(userId: string, notificationId: string): boolean {
    const userNotifications = this.notifications.get(userId);
    if (!userNotifications) return false;

    const index = userNotifications.findIndex((n: Notification) => n.id === notificationId);
    if (index !== -1) {
      userNotifications.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Notification templates
   */
  static templates = {
    transferSent: (recipientName: string, amount: string) => ({
      type: 'transfer' as NotificationType,
      severity: 'success' as NotificationSeverity,
      title: 'Transfer Sent',
      message: `You successfully sent ${amount} to ${recipientName}`,
    }),

    transferReceived: (senderName: string, amount: string) => ({
      type: 'transfer' as NotificationType,
      severity: 'success' as NotificationSeverity,
      title: 'Transfer Received',
      message: `You received ${amount} from ${senderName}`,
    }),

    cardAdded: (cardLast4: string) => ({
      type: 'card' as NotificationType,
      severity: 'success' as NotificationSeverity,
      title: 'Card Added',
      message: `New card ending in ${cardLast4} has been added to your account`,
    }),

    cardBlocked: (cardLast4: string) => ({
      type: 'card' as NotificationType,
      severity: 'warning' as NotificationSeverity,
      title: 'Card Blocked',
      message: `Your card ending in ${cardLast4} has been blocked`,
    }),

    profileUpdated: () => ({
      type: 'profile' as NotificationType,
      severity: 'info' as NotificationSeverity,
      title: 'Profile Updated',
      message: 'Your profile information has been successfully updated',
    }),

    passwordChanged: () => ({
      type: 'security' as NotificationType,
      severity: 'warning' as NotificationSeverity,
      title: 'Password Changed',
      message: 'Your password has been changed. If this was not you, please contact support immediately.',
    }),

    mfaEnabled: () => ({
      type: 'security' as NotificationType,
      severity: 'success' as NotificationSeverity,
      title: 'Two-Factor Authentication Enabled',
      message: 'Your account is now protected with two-factor authentication',
    }),

    accountCreated: (accountType: string) => ({
      type: 'account' as NotificationType,
      severity: 'success' as NotificationSeverity,
      title: 'Account Created',
      message: `Your new ${accountType} account has been created successfully`,
    }),

    suspiciousActivity: () => ({
      type: 'security' as NotificationType,
      severity: 'error' as NotificationSeverity,
      title: 'Suspicious Activity Detected',
      message: 'We detected unusual activity on your account. Please verify your recent transactions.',
    }),

    systemMaintenance: () => ({
      type: 'system' as NotificationType,
      severity: 'info' as NotificationSeverity,
      title: 'System Maintenance',
      message: 'MurphApp will undergo scheduled maintenance. Services may be temporarily unavailable.',
    }),
  };
}
