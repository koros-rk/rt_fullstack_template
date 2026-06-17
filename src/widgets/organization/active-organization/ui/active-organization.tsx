import { useOrganization } from '#/entities/organization/client/queries/useOrganization.ts'
import { ActiveOrganizationHeader } from '#/widgets/organization/active-organization/ui/active-organization-header.tsx'
import { ActiveOrganizationJson } from '#/widgets/organization/active-organization/ui/active-organization-json.tsx'
import { Card, Flex, Skeleton, Text } from '@radix-ui/themes'

export const ActiveOrganization = () => {
  const { data, isSuccess, isLoading } = useOrganization()

  if (isLoading) return <Skeleton style={{ flexGrow: '1', height: '100%' }} />

  return (
    <Flex flexGrow={'1'} direction={'column'}>
      <Card style={{ height: '100%' }}>
        {isSuccess && data.organization !== null && (
          <Flex direction={'column'} gap={'4'} height={'100%'}>
            <ActiveOrganizationHeader title={data.organization.name} />
            <ActiveOrganizationJson json={data} />
          </Flex>
        )}
        {isSuccess && data.organization === null && (
          <Flex height={'100%'}>
            <Text m={'auto'}>No Active Organization</Text>
          </Flex>
        )}
      </Card>
    </Flex>
  )
}
