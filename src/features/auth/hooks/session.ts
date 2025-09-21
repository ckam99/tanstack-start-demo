import { User } from "@/features/users/models/user";
import { useSession } from "@tanstack/react-start/server";

export type AuthSession = {
  token?: string;
  user?: User;
};

export function useAuthSession() {
  return useSession<AuthSession>({
    password: "ChangeThisBeforeShippingToProdOrYouWillBeFired",
  });
}
