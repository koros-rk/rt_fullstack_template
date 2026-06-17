import { getQueryClient } from '#/app/clients/query-client.ts'
import { WorkspacesQuery } from '#/entities/workspace/client/queries/useWorkspaces.ts'
import type { CreateWorkspaceSchemaType } from '#/entities/workspace/schemas/create-workspace.schema.ts'
import { WorkspaceContract } from '#/entities/workspace/server/contract/workspace.contract.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'

export const useCreateWorkspace = () => {
  const queryClient = getQueryClient()

  return useMutation({
    mutationKey: ['create-workspace'],
    mutationFn: (data: CreateWorkspaceSchemaType) => {
      return WorkspaceContract.create({ data })
    },
    onError: handleQueryError,
    onSuccess: (data) => {
      const { organizationId } = data
      const list_key = WorkspacesQuery({ organizationId }).queryKey

      const snapshot = queryClient.getQueryData(list_key)
      if (snapshot) queryClient.setQueryData(list_key, snapshot.concat(data))
    },
  })
}
