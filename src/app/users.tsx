import { createFileRoute, Link } from '@tanstack/react-router'
import { NavLink } from './__root'

export const Route = createFileRoute('/users')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className="block p-4">
    Hello "users"! <br />
    <NavLink to={"/users/1"}  className="text-blue-500 underline">User 1</NavLink>
    <br />
    <NavLink to={"/users/2"}  className="text-blue-500 underline">User 2</NavLink>
    <br />
    <NavLink to={"/users/3"}  className="text-blue-500 underline">User 3</NavLink>
    </div>
}
