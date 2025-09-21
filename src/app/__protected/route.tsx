import { checkAuthAction } from '@/features/auth/actions/auth';
import { createFileRoute, Link, Outlet, redirect } from '@tanstack/react-router'




export const Route = createFileRoute("/__protected")({
  beforeLoad: async ({location}) => {
     const ctx = await checkAuthAction();
     if (!ctx.authenticated) {
       throw redirect({
         to: "/auth/sign-in",
         search: { redirect: location.href },
       });
     }
  },
  component: RouteComponent,
});

function RouteComponent() {
   return (
     <div className="flex h-screen w-screen">
       <Sidebar />
       <div className="flex-1 flex-wrap">
         <Outlet />
       </div>
     </div>
   );
}

const Sidebar = () => {
  return (
    <div className={` bg-black flex flex-col w-[300px]`}>
      <div className="p-4 text-white font-bold bg-teal-500">My App</div>
      <div className="flex-1 flex flex-col justify-center">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/users"}>Users</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/profile"}>Profile</NavLink>
      </div>
    </div>
  );
};


type NavLinkProps = React.ComponentProps<typeof Link>;

export const NavLink = ({
  activeProps = {
    className: "text-black font-bold bg-white",
  },
  inactiveProps = { className: "hover:bg-white/20 text-white" },
  className = "",
  ...props
}: NavLinkProps) => (
  <Link
    {...props}
    activeProps={activeProps}
    inactiveProps={inactiveProps}
    className={`block p-4  ${className}`}
  />
);

export const NestlyNavLink = ({
  activeProps = {
    className: "text-teal-400 font-bold ",
  },
  inactiveProps = { className: "hover:text-teal-600 text-black" },
  className = "",
  ...props
}: NavLinkProps) => (
  <Link
    {...props}
    activeProps={activeProps}
    inactiveProps={inactiveProps}
    className={` p-1  ${className}`}
  />
);