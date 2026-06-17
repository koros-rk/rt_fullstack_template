import { useListOrganizations } from '#/entities/organization/client/queries/useListOrganizations.ts'
import { OrganizationsListCard } from '#/widgets/organization/organizations-list/ui/organizations-list-card.tsx'
import { Button, Flex, Skeleton } from '@radix-ui/themes'

export const OrganizationsList = () => {
  const { data, isLoading, isSuccess } = useListOrganizations()

  return (
    <Flex
      height={'100%'}
      direction={'column'}
      justify={'between'}
      width={'320px'}
      gap={'4'}
    >
      <Skeleton loading={isLoading} height={'100%'}>
        <Flex direction={'column'} gap={'2'}>
          {isSuccess &&
            data.map((org) => <OrganizationsListCard key={org.id} {...org} />)}
        </Flex>
      </Skeleton>
      <Button>Create Organization</Button>
    </Flex>
  )
}
