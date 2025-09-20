// src/routes/__root.tsx
/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import {
  Outlet,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'
import appCss from '@/styles/app.css?url'
import { ErrorLayout } from '@/components/layouts/ErrorLayout';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { loggingMiddleware } from '../midlewares/loggingMiddleware';
import {  registerGlobalMiddleware } from '@tanstack/react-start';


interface RootContext {
  title?: string
}

registerGlobalMiddleware({
  middleware: [loggingMiddleware],
})

// export const Route = createRootRoute({
export const Route = createRootRouteWithContext<RootContext>()({
  head: (ctx) => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      // {
      //   title:  "TanStack Start Starter",
      // },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  beforeLoad: () => ({ title: "TanStack Start" }),
  component: RootComponent,
  notFoundComponent: () => (
    <ErrorLayout>
      <h1 className="mb-2 text-4xl font-bold text-teal-700">
        404 | Page Not Found
      </h1>
      <p className="mb-8 text-center text-teal-600">
        The page you are looking for does not exist.
      </p>
    </ErrorLayout>
  ),
});


const queryClient = new QueryClient();

function RootComponent() {
  return (
    <RootDocument>
      <QueryClientProvider client={queryClient}>
        <Outlet />
      </QueryClientProvider>
    </RootDocument>
  );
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