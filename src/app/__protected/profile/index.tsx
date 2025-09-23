import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuthUserQuery } from "@/features/auth/hooks/auth";



export const Route = createFileRoute("/__protected/profile/")({
  component: RouteComponent,
});

function RouteComponent() {

  const { data: user, isLoading, isError, error } = useAuthUserQuery();

  if (isLoading) return <div>Loading...</div>;
  else if (isError) return <div>Error: {(error as Error).message}</div>;

  return <div className="p-5">
    {user?.email}
    <div> <Link to="/profile/logout" className='text-blue-500 hover:underline'>Log out</Link></div>
    </div>;
}
