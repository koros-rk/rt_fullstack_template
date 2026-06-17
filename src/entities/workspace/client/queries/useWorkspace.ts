import type { GetWorkspaceSchemaType } from '#/entities/workspace/schemas/get-workspace.schema.ts'
import { WorkspaceContract } from '#/entities/workspace/server/contract/workspace.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const WorkspaceQuery = (data: GetWorkspaceSchemaType) =>
  queryOptions({
    queryKey: ['workspace', { data }],
    queryFn: () => WorkspaceContract.find({ data }),
  })

export const useWorkspace = (data: GetWorkspaceSchemaType) => {
  return useQuery(WorkspaceQuery(data))
}
