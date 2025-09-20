import { authMiddleware } from "@/midlewares/authMiddleware";
import { findAuthUserUseCase } from "@/features/users/usecases/fetch";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

const getAuthUser = createServerFn()
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    let user = context.user;
    if(!user){
      user = await findAuthUserUseCase({ token: context.token! });
    }
    return user;
  });

export const Route = createFileRoute("/__protected/profile/")({
  component: RouteComponent,
  // loader: async () => await getAuthUser(),
});

function RouteComponent() {
  const initialData = Route.useLoaderData();

  const {data: user, isLoading, isError, error} = useQuery({
    queryKey: ["authUser"],
    queryFn: () => getAuthUser(),
    initialData,
  });

  if (isLoading) return <div>Loading...</div>;
  else if (isError) return <div>Error: {(error as Error).message}</div>;

  return <div>{user?.email}</div>;
}
