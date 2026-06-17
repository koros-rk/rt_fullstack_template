import type { Workspace } from '#/entities/organization/schemas/base.schema.ts'
import { Button, Card, Flex, Text } from '@radix-ui/themes'
import { useLocation, useMatch, useRouter } from '@tanstack/react-router'
import { DotIcon } from 'lucide-react'
import type { FC } from 'react'
import { useMemo } from 'react'

export const WorkspacesListCard: FC<Workspace> = (workspace) => {
  const router = useRouter()
  const location = useLocation()

  const match = useMatch({
    from: '/organization/workspaces/$slug',
    shouldThrow: false,
  })

  const isActive = useMemo(() => {
    if (!match) return false
    return match.params.slug === workspace.slug
  }, [location, match])

  const handleActivate = () => {
    router.navigate({
      to: '/organization/workspaces/$slug',
      params: { slug: workspace.slug },
    })
  }

  return (
    <Card>
      <Flex justify={'between'} align={'center'} gap={'4'}>
        <Flex align={'center'}>
          {isActive && <DotIcon color={'var(--accent-8)'} size={32} />}
          <Text>{workspace.name}</Text>
        </Flex>
        <Button disabled={isActive} onClick={handleActivate}>
          {isActive ? 'Active' : 'Activate'}
        </Button>
      </Flex>
    </Card>
  )
}
