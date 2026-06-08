import { GetWorkspaceContract } from '#/entities/organization/contracts/workspace/get-workspace.contract.ts'
import type { GetWorkspace } from '#/entities/organization/schemas/workspace/get-workspace.schema.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const WorkspaceQuery = (data: GetWorkspace) =>
  queryOptions({
    queryKey: ['workspace', { data }],
    queryFn: ({ signal }) => GetWorkspaceContract({ data, signal }),
  })

export const useWorkspace = (data: GetWorkspace) => {
  return useQuery(WorkspaceQuery(data))
}
