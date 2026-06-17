import { ActiveOrganization } from '#/widgets/organization/active-organization/ui/active-organization.tsx'
import { OrganizationsList } from '#/widgets/organization/organizations-list/ui/organizations-list.tsx'
import { Flex } from '@radix-ui/themes'
import { ClientOnly, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/organization/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Flex height={'100%'} py={'6'} direction={'column'} gap={'6'}>
      <Flex height={'100%'} gap={'8'}>
        <ClientOnly>
          <OrganizationsList />
          <ActiveOrganization />
        </ClientOnly>
      </Flex>
    </Flex>
  )
}
