import { z } from 'zod';
import { publicProcedure, protectedProcedure, router } from '../_core/trpc';
import { authService } from '../_core/auth';
import { TRPCError } from '@trpc/server';

export const authRouter = router({
  /**
   * Register a new user
   */
  register: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string().min(6),
        firstName: z.string().optional(),
        lastName: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const result = await authService.register(input);
        
        return {
          success: true,
          user: {
            id: result.user._id.toString(),
            email: result.user.email,
            firstName: result.user.firstName,
            lastName: result.user.lastName,
            role: result.user.role,
          },
          token: result.token,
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
        password: z.string().min(1),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const result = await authService.login(input.email, input.password);
        
        return {
          success: true,
          user: {
            id: result.user._id.toString(),
            email: result.user.email,
            firstName: result.user.firstName,
            lastName: result.user.lastName,
            role: result.user.role,
          },
          token: result.token,
        };
      } catch (error: any) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: error.message,
        });
      }
    }),

  /**
   * Logout user
   */
  logout: publicProcedure.mutation(async ({ ctx }) => {
    try {
      const token = ctx.req.headers.authorization?.replace('Bearer ', '') || 
                   ctx.req.cookies?.auth_token;
      
      if (token) {
        await authService.logout(token);
      }

      return {
        success: true,
        message: 'Logged out successfully',
      };
    } catch (error: any) {
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Logout failed',
      });
    }
  }),

  /**
   * Refresh token
   */
  refresh: publicProcedure.mutation(async ({ ctx }) => {
    try {
      const token = ctx.req.headers.authorization?.replace('Bearer ', '') || 
                   ctx.req.cookies?.auth_token;
      
      if (!token) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
          message: 'No token provided',
        });
      }

      const result = await authService.refreshToken(token);
      
      return {
        success: true,
        user: {
          id: result.user._id.toString(),
          email: result.user.email,
          firstName: result.user.firstName,
          lastName: result.user.lastName,
          role: result.user.role,
        },
        token: result.token,
      };
    } catch (error: any) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: error.message,
      });
    }
  }),

  /**
   * Get current user
   */
  me: publicProcedure.query(async ({ ctx }) => {
    try {
      const user = await authService.authenticateRequest(ctx.req);
      
      return {
        id: user._id.toString(),
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        status: user.status,
      };
    } catch (error: any) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'Not authenticated',
      });
    }
  }),
});
