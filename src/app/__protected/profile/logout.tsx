import { logoutAction } from '@/features/auth/actions/auth';
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute("/__protected/profile/logout")({
  loader: async ({}) => {
     await logoutAction()
     throw redirect({
       to: "/auth/sign-in",
     });
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Redirect...</div>
}
