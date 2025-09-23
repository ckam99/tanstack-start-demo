import { isRedirect, ParsedLocation, redirect, UseNavigateResult } from "@tanstack/react-router";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { ApiError } from "./axios";
import { logoutAction } from "@/features/auth/actions/auth";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function handleApiError(error: unknown, location?: ParsedLocation<{}>) {
  if (error instanceof ApiError) {
    if (error.status === 401) {
      throw redirect({
        to: "/auth/sign-in",
        search: {
          redirect: location?.href,
        },
      });
    }
  }
  throw error;
}


export async function safeExecute<T>(
  fn: () => Promise<T>,
): Promise<T | undefined> {
  try {
    return await fn();
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401 ) {
       await logoutAction();
       throw redirect({
          to: "/auth/sign-in",
          // search: {
          //   redirect: location?.href,
          // },
        });
        console.log("error is 401 2: ", error);
        
        return
      }
    }
    throw error;
  }
}