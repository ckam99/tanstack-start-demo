import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/custom/__custom/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello custom home page!</div>
}
