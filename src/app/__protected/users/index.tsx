import { createFileRoute } from '@tanstack/react-router'
import { NestlyNavLink } from '../route';
import { useFetchUsersQuery } from '@/features/users/hooks/user';
import { Button } from '@/components/ui/button';
import { fetchUsersAction } from '@/features/users/actions/user';
import { safeExecute } from '@/lib/utils';


export const Route = createFileRoute("/__protected/users/")({
  component: Page,
  loader: async () => safeExecute(() => fetchUsersAction()),
  errorComponent: (props) => {
    return (
      <div className="p-4">
        <h2 className="text-2xl font-bold">Error loading users </h2>
        <pre>{props.error.message}</pre>
      </div>
    );
  },
});


function Page() {
  Route.useLoaderData()
  const { data, isLoading, isError, error, refetch } = useFetchUsersQuery();

  return (
    <div className="block p-4">
      <h2 className="text-2xl font-bold">Users List</h2>

      {isLoading ? (
        <div>Loading...</div>
      ) : isError ? (
        <div className="p-4">
          <pre className=" text-red-400">{(error as Error).message}</pre>
          <Button
            onClick={() => {
              refetch();
            }}
          >
            Retry
          </Button>
        </div>
      ) : (
        <>
          <div className="mt-10" />
          {data?.result.map((user) => (
            <div key={user.id}>
              <NestlyNavLink to={`/users/${user.id}`} className="underline">
                 {user.first_name} {user.last_name}
              </NestlyNavLink>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
