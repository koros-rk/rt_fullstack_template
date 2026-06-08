import { useOrganization } from '#/entities/organization/queries/organization/useOrganization.ts'
import { authClient } from '#/server/better-auth/auth-client.ts'
import { Avatar, Flex, Popover, Skeleton, Text } from '@radix-ui/themes'
import { forwardRef } from 'react'

export const HeaderMenuTrigger = forwardRef<HTMLDivElement>((_p, ref) => {
  const ActiveOrganization = useOrganization()
  const Session = authClient.useSession()

  return (
    <Popover.Trigger>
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
            <Text size={'1'}>{ActiveOrganization.data?.role}</Text>
          </Skeleton>
        </Flex>
      </Flex>
    </Popover.Trigger>
  )
})
