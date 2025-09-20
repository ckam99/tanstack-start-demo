import { findUserUseCase } from '@/features/users/usecases/fetch';
import { useQuery } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start';
import { UserDetail } from '@/features/users/components/UserDetail';
import { User } from '@/features/users/models/user';
import { UserDetailSkeleton } from '@/features/users/components/UserDetailSkeleton';
import { ArrowLeft } from 'lucide-react';

export const Route = createFileRoute('/__protected/users/$userid')({
  component: RouteComponent,
})


const findUserById = createServerFn({ method: "GET" })
  .validator((data: string) => data)
  .handler(async (ctx) => {
    const user = await findUserUseCase(Number(ctx.data), {});
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  });


function RouteComponent() {
   const { userid } = Route.useParams();
    const initial = Route.useLoaderData();

    const {
      data: user,
      isLoading,
      isError,
      error,
    } = useQuery({
      queryKey: ["user", userid],
      queryFn: () => findUserById({ data: userid }),
      initialData: initial,
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    });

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
