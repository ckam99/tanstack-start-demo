import { User } from "@/features/users/models/user";
import { Fetch, FetchOptions } from "@/lib/fetcher";
import { authMiddleware } from "@/midlewares/authMiddleware";
import { createServerFn } from "@tanstack/react-start";


export const getAuthUserAction = createServerFn()
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const user = await fetchAuthUserQuery({ token: context.token! });
    return user;
  });
  
export const checkAuthAction = createServerFn()
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return context;
  });

export async function fetchAuthUserQuery(
    options: FetchOptions = {}
): Promise<User> {
    const user = await Fetch.get<User>(
    `http://localhost:8080/users/me`,
    options
    );
    console.log("user fetched in usecase", user);
    return user;
}