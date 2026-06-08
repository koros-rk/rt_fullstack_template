import { ActiveOrganization } from '#/widgets/organization/active-organization/ui/active-organization.tsx'
import { OrganizationList } from '#/widgets/organization/organization-list/ui/organization-list.tsx'
import { Flex } from '@radix-ui/themes'
import { ClientOnly, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/organizations/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Flex height={'100%'} py={'6'} direction={'column'} gap={'6'}>
      <Flex height={'100%'} gap={'8'}>
        <ClientOnly>
          <OrganizationList />
        </ClientOnly>
        <ActiveOrganization />
      </Flex>
    </Flex>
  )
}
