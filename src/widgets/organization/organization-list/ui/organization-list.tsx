import { getOrganizationCollection } from '#/entities/organization/collections/organiztion.collection.ts'
import { OrganizationListCard } from '#/widgets/organization/organization-list/ui/organization-list-card.tsx'
import { Button, Flex } from '@radix-ui/themes'
import { useLiveQuery } from '@tanstack/react-db'

export const OrganizationList = () => {
  const { data } = useLiveQuery((q) =>
    q.from({ organization: getOrganizationCollection() }),
  )

  return (
    <Flex
      height={'100%'}
      direction={'column'}
      justify={'between'}
      width={'320px'}
    >
      <Flex direction={'column'}>
        {data.map((org) => (
          <OrganizationListCard key={org.id} {...org} />
        ))}
      </Flex>
      <Button>Create Organization</Button>
    </Flex>
  )
}
