import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/custom/__custom')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <div>Custom layout</div>
      <Outlet />
    </div>
  );
}
