import { authClient } from '#/app/server/better-auth/auth-client.ts'
import { useOrganization } from '#/entities/organization/client/queries/useOrganization.ts'
import { Avatar, Flex, Skeleton, Text } from '@radix-ui/themes'
import { forwardRef } from 'react'

export const HeaderAccount = forwardRef<HTMLDivElement>((_p, ref) => {
  const ActiveOrganization = useOrganization()
  const Session = authClient.useSession()

  return (
    <Flex ref={ref} gap={'4'} align={'center'}>
      <Skeleton loading={Session.isPending}>
        <Avatar
          src={Session.data?.user.image ?? ''}
          fallback={(Session.data?.user.name ?? 'N A')
            .split(' ')
            .map((s) => s[0])
            .join('')}
        />
      </Skeleton>
      <Flex direction={'column'}>
        <Skeleton loading={Session.isPending}>
          <Text size={'2'}>{Session.data?.user.name}</Text>
        </Skeleton>
        <Skeleton loading={ActiveOrganization.isLoading}>
          <Text size={'1'}>
            {ActiveOrganization.data?.role ?? 'No  Organization'}
          </Text>
        </Skeleton>
      </Flex>
    </Flex>
  )
})
