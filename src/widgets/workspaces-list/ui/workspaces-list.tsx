import { useListWorkspace } from '#/entities/workspace/client/queries/useWorkspaces.ts'
import { WorkspacesListCard } from '#/widgets/workspaces-list/ui/workspaces-list-card.tsx'
import { WorkspacesListCreate } from '#/widgets/workspaces-list/ui/workspaces-list-create.tsx'
import { Flex, Skeleton } from '@radix-ui/themes'
import type { FC } from 'react'

interface Props {
  organizationId: string
}

export const WorkspacesList: FC<Props> = ({ organizationId }) => {
  const { data: workspaces, isLoading } = useListWorkspace({ organizationId })

  return (
    <Skeleton loading={isLoading}>
      <Flex
        height={'100%'}
        direction={'column'}
        justify={'between'}
        width={'320px'}
        gap={'4'}
      >
        <Flex direction={'column'} gap={'2'}>
          {(workspaces ?? []).map((org) => (
            <WorkspacesListCard key={org.id} {...org} />
          ))}
        </Flex>
        <WorkspacesListCreate />
      </Flex>
    </Skeleton>
  )
}
