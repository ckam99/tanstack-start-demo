import { AuthSession } from "@/features/auth/hooks/session";
import { createMiddleware } from "@tanstack/react-start";


export const loggingMiddleware = createMiddleware({ type: "function" }).server(
  async ({ next, context }) => {
   try{
     const ctx = context as unknown as AuthSession;
    console.log(
      "loggingMiddleware: authenticate user: ",
      ctx.user?.email || ctx.user?.first_name
    );
   }catch(err){
    console.log("loggingMiddleware: reading context value: ", err);
   }
    return next();
  }
);
