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
    // let user: User | null = null;
    // try {
    //   user = await fetchAuthUserUseCase({ token: context.token });
    // } catch (err) {
    //     if (err instanceof ApiError) {
    //       console.error("Erreur API", err.status, err.message, err.data);
    //     } else {
    //       console.error("Erreur inconnue", err);
    //     }
    // }
    return next({
      context: {
        token: context.token,
        authenticated: !!context.token,
      },
    });
  });
