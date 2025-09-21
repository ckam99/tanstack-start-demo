import { useMutation } from "@tanstack/react-query";
import { redirect } from "@tanstack/react-router";
import { signInAction } from "../actions/login";


export const useLoginQuery = () => {
  return useMutation({
    mutationFn: signInAction,
    onSuccess: (data) => {
      localStorage.setItem("token", data.accessToken);
      throw redirect({ to: "/" });
    },
    onError: (error) => {
      console.error(error.message);
    },
  });
};