import {
  checkLoggedUserAction,
  getLoggedUserAction,
  logoutAction,
} from "@/features/auth/actions/auth";
import { ApiError } from "@/lib/axios";
import {
  createFileRoute,
  Link,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import { User as IconUser } from "lucide-react";

export const Route = createFileRoute("/__protected")({
  beforeLoad: async ({ location }) => {
    // const user = await getLoggedUserAction();
    // if (!user) {
    //   throw redirect({
    //     to: "/auth/sign-in",
    //     search: { redirect: location.href !== "/profile" ? location.href  : "/"},
    //   });
    // }
    try {
      await checkLoggedUserAction();
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 401) {
          await logoutAction();
          throw redirect({
            to: "/auth/sign-in",
            search: {
              redirect: location.href !== "/profile" ? location.href : "/",
            },
          });
        }
      }
    }
  },
  component: RouteComponent,
  loader: async ({}) => getLoggedUserAction(),
});

function RouteComponent() {
  const authUser = Route.useLoaderData();

  return (
    <div className="flex h-screen w-screen">
      <Sidebar />
      <div className="flex-1 flex-wrap">
        {/* TopBar */}
        <div className="w-full flex">
          {authUser && (
            <div className="flex-1 flex items-center gap-5 justify-end  p-3">
              <div className="flex items-center">
                <IconUser />
                <Link to="/profile/logout">
                  {`${authUser.first_name} ${authUser.last_name}`}
                </Link>
              </div>

              <Link
                to="/profile/logout"
                className="text-blue-500 hover:underline"
              >
                Log out
              </Link>
            </div>
          )}
        </div>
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
