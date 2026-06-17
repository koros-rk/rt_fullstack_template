import { getQueryClient } from '#/app/clients/query-client.ts'
import type { Workspace } from '#/entities/organization/schemas/base.schema.ts'
import { WorkspacesQuery } from '#/entities/workspace/client/queries/useWorkspaces.ts'
import type { UpdateWorkspaceSchemaType } from '#/entities/workspace/schemas/update-workspace.schema.ts'
import { WorkspaceContract } from '#/entities/workspace/server/contract/workspace.contract.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'

export const useUpdateWorkspace = () => {
  const queryClient = getQueryClient()

  return useMutation({
    mutationKey: ['update-workspace'],
    mutationFn: (data: UpdateWorkspaceSchemaType) => {
      return WorkspaceContract.update({ data })
    },
    onError: handleQueryError,
    onSuccess: (data) => {
      const { organizationId } = data
      const list_key = WorkspacesQuery({ organizationId }).queryKey

      const snapshot = queryClient.getQueryData<Workspace[]>(list_key)
      if (snapshot)
        queryClient.setQueryData(
          list_key,
          snapshot.map((ws) => {
            if (ws.id === data.id) return data
            return ws
          }),
        )
    },
  })
}
