import { useAuthSession } from "@/features/auth/hooks/session";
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
