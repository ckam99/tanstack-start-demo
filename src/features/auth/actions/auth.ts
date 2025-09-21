import { User } from "@/features/users/models/user";
import { axios, FetchOptions } from "@/lib/axios";
import { authMiddleware } from "@/midlewares/middleware";
import { createServerFn } from "@tanstack/react-start";
import { useAuthSession } from "../hooks/session";


export const getLoggedUserAction = createServerFn()
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return context.user;
  });


  export const logoutAction = createServerFn()
    .handler(async () => {
      const session = await useAuthSession();
      await session.clear()
    });

export async function fetchLoggedUserQuery(
    options: FetchOptions = {}
): Promise<User> {
    const user = await axios.get<User>(
    `http://localhost:8080/users/me`,
    options
    );
    return user;
}