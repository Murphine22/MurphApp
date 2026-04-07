import { z } from 'zod';
import { protectedProcedure, router } from '../_core/trpc';
import { CardService } from '../services/card.service';
import { AuditService } from '../services/audit.service';
import { TRPCError } from '@trpc/server';

export const cardRouter = router({
  /**
   * Add a new card
   */
  add: protectedProcedure
    .input(
      z.object({
        cardNumber: z.string(),
        cardholderName: z.string(),
        expiryMonth: z.number(),
        expiryYear: z.number(),
        cvv: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const card = await CardService.addCard(ctx.user._id.toString(), {
          cardNumber: input.cardNumber,
          cardholderName: input.cardholderName,
          expiryMonth: input.expiryMonth,
          expiryYear: input.expiryYear,
          cvv: input.cvv,
        });

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'CARD_ADDED',
          entity: 'CARD',
          entityId: card._id.toString(),
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          data: {
            cardId: card._id.toString(),
            cardToken: card.cardToken,
            last4: card.last4,
            brand: card.brand,
            status: card.status,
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
   * Get all user cards
   */
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      if (!ctx.user) throw new Error('User not authenticated');

      const cards = await CardService.getUserCards(ctx.user._id.toString());

      return {
        success: true,
        data: cards.map((card) => ({
          cardId: card._id.toString(),
          cardToken: card.cardToken,
          last4: card.last4,
          brand: card.brand,
          cardholderName: card.cardholderName,
          expiryMonth: card.expiryMonth,
          expiryYear: card.expiryYear,
          status: card.status,
          isDefault: card.isDefault,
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
   * Get card details
   */
  get: protectedProcedure
    .input(z.object({ cardId: z.string() }))
    .query(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const card = await CardService.getCard(input.cardId);

        if (!card || card.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        return {
          success: true,
          data: {
            cardId: card._id.toString(),
            cardToken: card.cardToken,
            last4: card.last4,
            brand: card.brand,
            cardholderName: card.cardholderName,
            expiryMonth: card.expiryMonth,
            expiryYear: card.expiryYear,
            status: card.status,
            isDefault: card.isDefault,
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
   * Delete a card
   */
  delete: protectedProcedure
    .input(z.object({ cardId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const card = await CardService.getCard(input.cardId);

        if (!card || card.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        await CardService.deleteCard(input.cardId);

        await AuditService.logAction({
          userId: ctx.user._id.toString(),
          action: 'CARD_DELETED',
          entity: 'CARD',
          entityId: input.cardId,
          ipAddress: ctx.req.ip,
          userAgent: ctx.req.get('user-agent'),
        });

        return {
          success: true,
          message: 'Card deleted successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Set card as default
   */
  setDefault: protectedProcedure
    .input(z.object({ cardId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const card = await CardService.getCard(input.cardId);

        if (!card || card.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        await CardService.setDefaultCard(ctx.user._id.toString(), input.cardId);

        return {
          success: true,
          message: 'Card set as default',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Block a card
   */
  block: protectedProcedure
    .input(z.object({ cardId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const card = await CardService.getCard(input.cardId);

        if (!card || card.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        await CardService.blockCard(input.cardId);

        await AuditService.logSecurityEvent(
          ctx.user._id.toString(),
          'CARD_BLOCKED',
          { cardToken: card.cardToken },
          ctx.req.ip,
          ctx.req.get('user-agent')
        );

        return {
          success: true,
          message: 'Card blocked successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),

  /**
   * Unblock a card
   */
  unblock: protectedProcedure
    .input(z.object({ cardId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) throw new Error('User not authenticated');

        const card = await CardService.getCard(input.cardId);

        if (!card || card.userId !== ctx.user._id.toString()) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'Access denied',
          });
        }

        await CardService.unblockCard(input.cardId);

        await AuditService.logSecurityEvent(
          ctx.user._id.toString(),
          'CARD_UNBLOCKED',
          { cardToken: card.cardToken },
          ctx.req.ip,
          ctx.req.get('user-agent')
        );

        return {
          success: true,
          message: 'Card unblocked successfully',
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: error.message,
        });
      }
    }),
});
