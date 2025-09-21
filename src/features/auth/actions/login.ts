import { Fetch } from "@/lib/fetcher";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Token } from "../models/auth";



export const loginRequestSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string("Password is required")
  .min(6, "Password must be at least 6 characters long"),
});

type LoginRequest = z.infer<typeof loginRequestSchema>



export const signInAction = createServerFn({ method: "POST" })
  .validator(loginRequestSchema)
  .handler(async ({ data }) => {
     const token = await Fetch.post<Token>(
       `http://localhost:8080/auth/email/login`,
       {
         body: data,
         headers: {
           "Content-Type": "application/json",
           "X-Role": "User",
         },
       }
     );
     return token;
  });
  