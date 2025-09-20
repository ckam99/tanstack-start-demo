import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/auth')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-teal-600">
      <div className="bg-white p-8 rounded shadow-md">
        <Outlet />
      </div>
    </div>
  );
}
