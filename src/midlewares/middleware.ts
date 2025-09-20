import { createMiddleware } from "@tanstack/react-start";

export const awesomeMiddleware = createMiddleware({ type: "function" })
  .server(({ next }) => {
    return next({
      context: {
        isAwesome: Math.random() > 0.5,
      },
    });
  });
