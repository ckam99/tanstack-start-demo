import { axios } from "@/lib/axios";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Token } from "../models/auth";
import { useAuthSession } from "../hooks/session";
import { fetchLoggedUserQuery } from "./auth";



export const loginRequestSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string("Password is required")
  .min(6, "Password must be at least 6 characters long"),
});


export const signInAction = createServerFn({ method: "POST" })
  .validator(loginRequestSchema)
  .handler(async ({ data }) => {
    try {
       const token = await axios.post<Token>(
         `http://localhost:8080/auth/email/login`,
         {
           body: data,
           headers: {
             "Content-Type": "application/json",
             "X-Role": "User",
           },
         }
       );

       const user = await fetchLoggedUserQuery({ token: token.accessToken });

       const session = await useAuthSession();
       await session.update({
        token: token.accessToken,
        user: user
       })

    } catch (error) {
      throw error
    }
    
  });
  