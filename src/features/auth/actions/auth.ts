import { User } from "@/features/users/models/user";
import { axios, FetchOptions } from "@/lib/axios";
import { createServerFn } from "@tanstack/react-start";
import { useAuthSession } from "../hooks/session";
import { authMiddleware } from "@/midlewares/auth";

export const getLoggedUserAction = createServerFn()
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return context.user;
  });

export const logoutAction = createServerFn().handler(async () => {
  const session = await useAuthSession();
  await session.clear();
});

export async function fetchLoggedUserQuery(
  options: FetchOptions = {}
): Promise<User> {
  const user = await axios.get<User>(`users/me`, options);
  return user;
}
