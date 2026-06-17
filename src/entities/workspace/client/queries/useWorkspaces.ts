import type { ListWorkspacesSchemaType } from '#/entities/workspace/schemas/list-workspaces.schema.ts'
import { WorkspaceContract } from '#/entities/workspace/server/contract/workspace.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const WorkspacesQuery = (data: ListWorkspacesSchemaType) =>
  queryOptions({
    queryKey: ['list-workspaces', { data }],
    queryFn: () => WorkspaceContract.list({ data }),
  })

export const useListWorkspace = (data: ListWorkspacesSchemaType) => {
  return useQuery(WorkspacesQuery(data))
}
