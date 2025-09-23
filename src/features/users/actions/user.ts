import { createServerFn } from "@tanstack/react-start";
import {  axios, ResponseResult } from "@/lib/axios";
import { User } from "../models/user";
import { authMiddleware } from "@/midlewares/auth";
import { AuthSession } from "@/features/auth/hooks/session";



export const fetchUserAction = createServerFn({ method: "GET" })
  .validator((data: string) => data)
  .handler(async ({context, data}) => {
      const { token } = context as unknown as AuthSession;
      const user = await axios.get<User>(`/users/${data}`, {
        token: token,
      });
      return user;
  });


export const fetchUsersAction = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({context}) => {
        const result = await axios.get<ResponseResult<User[]>>(`/users`, {
          credentials: 'include',
          token: context.token,
        });
        return result;
  });

  