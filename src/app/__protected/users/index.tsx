import { createFileRoute } from '@tanstack/react-router'
import { NestlyNavLink } from '../route';
import { useFetchUsersQuery } from '@/features/users/hooks/user';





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


  const { data: users = [], isLoading, isError, error } = useFetchUsersQuery();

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
