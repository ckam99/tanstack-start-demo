import { createFileRoute } from '@tanstack/react-router'
import { NestlyNavLink } from '../route';
import { createServerFn } from '@tanstack/react-start';
import { useQuery } from '@tanstack/react-query';
import { fetchUsersUseCase } from '@/features/users/usecases/fetch';



const fetchUsers = createServerFn().handler(async () => {
  return fetchUsersUseCase({});
});

export const Route = createFileRoute("/__protected/users/")({
  component: Page,
  // loader: async () => await fetchUsers(),
  errorComponent: (props) => {
    return (
      <div className="p-4">
        <h2 className="text-2xl font-bold">Error loading users</h2>
        <pre>{props.error.message}</pre>
      </div>
    );
  },
});



function Page() {

  const initialData = Route.useLoaderData();

  const {
    data: users = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    initialData: initialData,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  });

  // if(isLoading){
  //   return <div className="p-4">Loading...</div>;
  // }
  // else if (isError) {
  //   return (
  //     <div className="p-4">
  //       <h2 className="text-2xl font-bold">Error loading users</h2>
  //       <pre>{(error as Error).message}</pre>
  //     </div>
  //   );
  // }

  return (
    <div className="block p-4">
      <h2 className="text-2xl font-bold">Users List</h2>

      {isLoading ? (
        <div>Loading...</div>
      ) : isError ? (
        <div className="p-4">
          <h2 className="text-2xl font-bold">Error loading users</h2>
          <pre>{(error as Error).message}</pre>
        </div>
      ) : 

      <>
        <div className="mt-10" />
        {users.map((user) => (
          <div key={user.id}>
            <NestlyNavLink to={`/users/${user.id}`} className="underline">
              {user.name}
            </NestlyNavLink>
          </div>
        ))}
      </>
      }
    </div>
  );
}
