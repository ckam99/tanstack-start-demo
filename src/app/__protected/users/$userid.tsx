import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__protected/users/$userid')({
  component: RouteComponent,
})

function RouteComponent() {
   const { userid } = Route.useParams();
   return <div>User {userid}</div>;
}
