import { WorkspaceQuery } from '#/entities/workspace/client/queries/useWorkspace.ts'
import { Skeleton, Text } from '@radix-ui/themes'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/organization/workspaces/$slug')({
  component: RouteComponent,
  pendingComponent: Skeleton,
  loader: ({ context, params }) => {
    const { slug } = params
    const queryClient = context.queryClient
    return queryClient.ensureQueryData(WorkspaceQuery({ by: 'slug', slug }))
  },
})

function RouteComponent() {
  const s = Route.useLoaderData()

  return <Text>Workspace {s.name}</Text>
}
