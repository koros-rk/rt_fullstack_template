import { useSetActiveOrganization } from '#/entities/organization/mutations/organization/useSetActiveOrganization.ts'
import { useOrganization } from '#/entities/organization/queries/organization/useOrganization.ts'
import type { Organization } from '#/entities/organization/schemas/base.schema.ts'
import { Button, Card, Flex, Text } from '@radix-ui/themes'
import { DotIcon } from 'lucide-react'
import type { FC } from 'react'

export const OrganizationListCard: FC<Organization> = (org) => {
  const { data } = useOrganization()
  const { mutate } = useSetActiveOrganization()

  const isActive = data?.organization?.id === org.id
  const handleActivate = () => {
    mutate({ data: { organizationId: org.id } })
  }

  return (
    <Card>
      <Flex justify={'between'} align={'center'} gap={'4'}>
        <Flex align={'center'}>
          {isActive && <DotIcon color={'var(--accent-8)'} size={32} />}
          <Text>{org.name}</Text>
        </Flex>
        <Button disabled={isActive} onClick={handleActivate}>
          {isActive ? 'Active' : 'Activate'}
        </Button>
      </Flex>
    </Card>
  )
}
