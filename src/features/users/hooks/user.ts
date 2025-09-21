import { useQuery } from "@tanstack/react-query";
import { fetchUserAction, fetchUsersAction } from "../actions/user";
import { User } from "../models/user";



export const useFetchUserQuery = (userId: number, defaultValue?: User) => {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUserAction({ data: userId }),
    initialData: defaultValue,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  });
};


export const useFetchUsersQuery = () => {
    return useQuery({
      queryKey: ["users"],
      queryFn: fetchUsersAction,
      //initialData: [],
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    });

}