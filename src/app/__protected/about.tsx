import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute("/__protected/about")({
  head: () => {
    return {
      meta: [
        {
          title: "About Page",
        },
        {
          name: "description",
          content: "Super Content",
        },
      ],
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <div>
    <h1 className="text-4xl">About Page</h1>
    <p>This is the about page of the protected section.</p>
  </div>
}
