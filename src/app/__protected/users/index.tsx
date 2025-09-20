import { createFileRoute } from '@tanstack/react-router'
import { NestlyNavLink } from '../route';

export const Route = createFileRoute('/__protected/users/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="block p-4">
      Hello "users"! <br />
      <div className="mt-10" />
      <NestlyNavLink to={"/users/1"} className=" underline">
        User 1
      </NestlyNavLink>
      <br />
      <NestlyNavLink to={"/users/2"} className=" underline">
        User 2
      </NestlyNavLink>
      <br />
      <NestlyNavLink to={"/users/3"} className=" underline">
        User 3
      </NestlyNavLink>
    </div>
  );
}
