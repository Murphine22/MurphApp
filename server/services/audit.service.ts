import { AuditLogDB } from '../db/mongodb';

/**
 * Audit service - logs all user actions for compliance
 */
export class AuditService {
  /**
   * Log an action
   */
  static async logAction(auditData: {
    userId: string;
    action: string;
    entity: string;
    entityId?: string;
    changesBefore?: Record<string, any>;
    changesAfter?: Record<string, any>;
    ipAddress?: string;
    userAgent?: string;
    status?: 'success' | 'failure';
  }): Promise<void> {
    try {
      await AuditLogDB.create({
        userId: auditData.userId,
        action: auditData.action,
        entity: auditData.entity,
        entityId: auditData.entityId || '',
        changesBefore: auditData.changesBefore,
        changesAfter: auditData.changesAfter,
        ipAddress: auditData.ipAddress,
        userAgent: auditData.userAgent,
        status: auditData.status || 'success',
      });
    } catch (error) {
      console.error('[Audit] Failed to log action:', error);
    }
  }

  /**
   * Log user login
   */
  static async logLogin(userId: string, ipAddress?: string, userAgent?: string): Promise<void> {
    await this.logAction({
      userId,
      action: 'LOGIN',
      entity: 'USER',
      entityId: userId,
      ipAddress,
      userAgent,
      status: 'success',
    });
  }

  /**
   * Log failed login
   */
  static async logFailedLogin(email: string, ipAddress?: string, userAgent?: string): Promise<void> {
    await this.logAction({
      userId: 'unknown',
      action: 'LOGIN_FAILED',
      entity: 'USER',
      ipAddress,
      userAgent,
      status: 'failure',
    });
  }

  /**
   * Log security event
   */
  static async logSecurityEvent(
    userId: string,
    action: string,
    metadata?: Record<string, any>,
    ipAddress?: string,
    userAgent?: string
  ): Promise<void> {
    await this.logAction({
      userId,
      action,
      entity: 'SECURITY',
      entityId: userId,
      changesAfter: metadata,
      ipAddress,
      userAgent,
      status: 'success',
    });
  }

  /**
   * Log transaction
   */
  static async logTransaction(
    userId: string,
    transactionId: string,
    action: string,
    metadata?: Record<string, any>
  ): Promise<void> {
    await this.logAction({
      userId,
      action,
      entity: 'TRANSACTION',
      entityId: transactionId,
      changesAfter: metadata,
      status: 'success',
    });
  }

  /**
   * Get user audit logs
   */
  static async getUserLogs(userId: string, limit = 100) {
    return await AuditLogDB.findByUserId(userId, limit);
  }

  /**
   * Get logs by action
   */
  static async getLogsByAction(action: string) {
    return await AuditLogDB.findByAction(action);
  }
}
