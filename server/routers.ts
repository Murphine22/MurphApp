import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { authRouter } from "./routers/auth.router";
import { accountRouter } from "./routers/account.router";
import { transactionRouter } from "./routers/transaction.router";
import { cardRouter } from "./routers/card.router";
import { userRouter } from "./routers/user.router";
import { adminRouter } from "./routers/admin.router";
import { receiptRouter } from "./routers/receipt.router";
import { notificationRouter } from "./routers/notification.router";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    ...authRouter._def.procedures,
  }),
  accounts: accountRouter,
  transactions: transactionRouter,
  cards: cardRouter,
  users: userRouter,
  admin: adminRouter,
  receipts: receiptRouter,
  notifications: notificationRouter,
});

export type AppRouter = typeof appRouter;

