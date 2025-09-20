import { createMiddleware } from "@tanstack/react-start";
import { awesomeMiddleware } from "./middleware";

export const loggingMiddleware = createMiddleware({ type: "function" })
.middleware([awesomeMiddleware])
  .server(async ({ next ,context }) => {
     console.log("Is awesome?", context.isAwesome);
    //  console.log("Request received:", data);
    return next();
  })