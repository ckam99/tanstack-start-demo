import { createFileRoute, Link } from '@tanstack/react-router'
import { UserDetail } from '@/features/users/components/UserDetail';
import { User } from '@/features/users/models/user';
import { UserDetailSkeleton } from '@/features/users/components/UserDetailSkeleton';
import { ArrowLeft } from 'lucide-react';
import { useFetchUserQuery } from '@/features/users/hooks/user';

export const Route = createFileRoute('/__protected/users/$userId')({
  component: RouteComponent,
})


function RouteComponent() {
   const { userId } = Route.useParams();
    const initial = Route.useLoaderData();

    const {
      data: user,
      isLoading,
      isError,
      error,
    } = useFetchUserQuery(parseInt(userId), initial);

    if (isLoading) {
      return (
        <UserDetailSkeleton className="p-4"/>
      );

    }if (isError) {
      return (
        <div className="p-4">
          <h2 className="text-2xl font-bold">Error loading user</h2>
          <pre>{(error as Error).message}</pre>
        </div>
      );
    }

   return (
     <div className="p-4">
       <div className="flex items-center">
         <ArrowLeft className="inline size-5 mr-2 text-gray-600" />
         <Link to="/users" className="text-teal-600 hover:underline">
           Back to users list
         </Link>
       </div>
       <UserDetail user={user as User} />
     </div>
   );
}
