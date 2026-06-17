import { Button, Flex, Heading } from '@radix-ui/themes'
import { useRouter } from '@tanstack/react-router'
import type { FC } from 'react'

interface Props {
  title: string
}

export const ActiveOrganizationHeader: FC<Props> = ({ title }) => {
  const router = useRouter()

  const handleToWorkspaces = () => {
    router.navigate({ to: '/organization/workspaces' })
  }

  return (
    <Flex align={'center'} justify={'between'}>
      <Heading size={'4'}>{title}</Heading>
      <Flex gap={'4'}>
        <Button onClick={handleToWorkspaces}>Workspaces</Button>
        <Button>Members</Button>
      </Flex>
    </Flex>
  )
}
