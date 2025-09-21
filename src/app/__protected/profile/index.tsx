import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { getAuthUserAction } from "@/features/auth/actions/auth";



export const Route = createFileRoute("/__protected/profile/")({
  component: RouteComponent,
});

function RouteComponent() {
  const initialData = Route.useLoaderData();

  const {
    data: user,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["authUser"],
    queryFn: () => getAuthUserAction(),
    initialData,
  });

  if (isLoading) return <div>Loading...</div>;
  else if (isError) return <div>Error: {(error as Error).message}</div>;

  return <div>{user?.email}</div>;
}
