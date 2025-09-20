// src/routes/__root.tsx
/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  Link,
} from '@tanstack/react-router'
import appCss from '@/styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'TanStack Start Starter',
      },
    ],
     links: [{ rel: 'stylesheet', href: appCss }],
  }),
  component: RootComponent,
  notFoundComponent: () => <div>404!</div>,
})

type NavLinkProps = React.ComponentProps<typeof Link>

export const NavLink = (props: NavLinkProps) => <Link {...props}  activeProps={{
            className: 'text-blue-500 font-bold',
          }}
          inactiveProps={{
            className: '',
          }}/>

function RootComponent() {
  return (
    <RootDocument>
      <div className="flex h-screen w-screen">
         <div className="w-[300px] h-full bg-teal-100">
          <NavLink className="block p-4 hover:bg-teal-200" to={"/"} >Home</NavLink>
          <NavLink className="block p-4 hover:bg-teal-200" to={"/users"} 
         
         
          >Users</NavLink>
          <NavLink className="block p-4 hover:bg-teal-200" to={"/about"} >About</NavLink>
         </div>
          <div className="flex-1"><Outlet /></div>
      </div>
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}