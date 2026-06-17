import { getQueryClient } from '#/app/clients/query-client.ts'
import type { Workspace } from '#/entities/organization/schemas/base.schema.ts'
import { WorkspacesQuery } from '#/entities/workspace/client/queries/useWorkspaces.ts'
import type { DeleteWorkspaceSchemaType } from '#/entities/workspace/schemas/delete-workspace.schema.ts'
import { WorkspaceContract } from '#/entities/workspace/server/contract/workspace.contract.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'

export const useDeleteWorkspace = () => {
  const queryClient = getQueryClient()

  return useMutation({
    mutationKey: ['delete-workspace'],
    mutationFn: (data: DeleteWorkspaceSchemaType) => {
      return WorkspaceContract.delete({ data })
    },
    onError: handleQueryError,
    onSuccess: (data) => {
      const { organizationId } = data
      const list_key = WorkspacesQuery({ organizationId }).queryKey

      const snapshot = queryClient.getQueryData<Workspace[]>(list_key)
      if (snapshot)
        queryClient.setQueryData(
          list_key,
          snapshot.filter((ws) => ws.id !== data.id),
        )
    },
  })
}
