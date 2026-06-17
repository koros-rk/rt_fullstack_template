import { OrganizationQuery } from '#/entities/organization/client/queries/useOrganization.ts'
import { WorkspacesList } from '#/widgets/workspaces-list/ui/workspaces-list.tsx'
import { Flex, Skeleton, Text } from '@radix-ui/themes'
import { ClientOnly, createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/organization/workspaces')({
  component: RouteComponent,
  pendingComponent: Skeleton,
  loader: async ({ context }) => {
    const queryClient = context.queryClient
    return await queryClient.ensureQueryData(OrganizationQuery())
  },
})

function RouteComponent() {
  const { organization } = Route.useLoaderData()

  return (
    <Flex height={'100%'} py={'6'} direction={'column'} gap={'6'}>
      <Flex height={'100%'} gap={'8'}>
        <ClientOnly>
          {organization !== null && (
            <WorkspacesList organizationId={organization.id} />
          )}
          {organization === null && (
            <Text m={'auto'}>Organization not found</Text>
          )}
          <Outlet />
        </ClientOnly>
      </Flex>
    </Flex>
  )
}
