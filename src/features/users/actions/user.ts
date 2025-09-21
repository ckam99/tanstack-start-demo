import { createServerFn } from "@tanstack/react-start";
import { Fetch } from "@/lib/fetcher";
import { User } from "../models/user";


export const fetchUserAction = createServerFn({ method: "GET" })
  .validator((data: number) => data)
  .handler(async (ctx) => {
    const user = await Fetch.get<User>(
          `${process.env.API_URL}/users/${ctx.data}`,
          {}
    );
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  });


export const fetchUsersAction = createServerFn({ method: "GET" })
  .handler(async () => {
    const result = await Fetch.get<User[]>(`${process.env.API_URL}/users`, {});
    return result
  });

  