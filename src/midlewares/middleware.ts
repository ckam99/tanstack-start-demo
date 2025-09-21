import { AuthSession, useAuthSession } from "@/features/auth/hooks/session";
import { createMiddleware } from "@tanstack/react-start";

export const authMiddleware = createMiddleware({ type: "function" })
  .server(async ({ next }) => {
    const session = await useAuthSession()
    return next({
      context: {
        token: session.data.token,
        user: session.data.user,
      },
    });
  });

export const loggingMiddleware = createMiddleware({ type: "function" }).server(
  async ({ next, context }) => {
   try{
     const ctx = context as unknown as AuthSession;
    console.log(
      "loggingMiddleware: authenticate user: ",
      ctx.user?.email || ctx.user?.name
    );
   }catch(err){
    console.log("loggingMiddleware: reading context value: ", err);
   }
    return next();
  }
);
