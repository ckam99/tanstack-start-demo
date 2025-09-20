import * as fs from 'node:fs'
import DashboardOverview from '@/features/dashboard/views/DashboardOverview';
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const filePath = 'count.txt'

async function readCount() {
  return parseInt(
    await fs.promises.readFile(filePath, 'utf-8').catch(() => '0'),
  )
}

const getCount = createServerFn({
  method: 'GET',
}).handler(() => {
  return readCount()
})

const updateCount = createServerFn({ method: 'POST' })
  .validator((d: number) => d)
  .handler(async ({ data }) => {
    const count = await readCount()
    await fs.promises.writeFile(filePath, `${count + data}`)
  })



export const Route = createFileRoute("/__protected/")({
  component: Home,
  loader: async () => await getCount(),
  head: () => {
    return {
      meta: [
        {
          title: "Dashboard ",
        },
        {
          name: "description",
          content: "TanStack Start Starter Dashboard",
        },
      ],
    };
  },
});


function Home() {
  const router = useRouter()
  const state = Route.useLoaderData()

  return (

    <DashboardOverview  count={state} 
     onUpdateCount={() => {
        updateCount({ data: 1 }).then(() => {
          router.invalidate()
        })
      }}
    />
  )
}


