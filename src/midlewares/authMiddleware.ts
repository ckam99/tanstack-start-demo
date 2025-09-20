import { findAuthUserUseCase } from "@/features/users/usecases/fetch";
import { createMiddleware } from "@tanstack/react-start";

export const authMiddleware = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    let token: string | null | undefined = null;
    if (typeof window !== "undefined") {
      token = localStorage.getItem("token");
    }
    return next({
      sendContext: {
        token: token,
      },
    });
  })
  .server(async ({ next, context }) => {
    console.log("context in auth middleware", context);
    const user = await findAuthUserUseCase({ token: context.token });

    return next({
      context: {
        token: context.token,
        user
      },
    });
  });