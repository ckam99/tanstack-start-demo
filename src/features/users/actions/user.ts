import { createServerFn } from "@tanstack/react-start";
import { axios } from "@/lib/axios";
import { User } from "../models/user";


export const fetchUserAction = createServerFn({ method: "GET" })
  .validator((data: number) => data)
  .handler(async (ctx) => {
    const user = await axios.get<User>(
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
    const result = await axios.get<User[]>(`${process.env.API_URL}/users`, {});
    return result
  });

  