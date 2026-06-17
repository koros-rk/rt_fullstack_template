import { getQueryClient } from '#/app/clients/query-client.ts'
import { LeaveOrganizationContract } from '#/entities/organization/server/contracts/leave-organization.contract.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'

export const useLeaveOrganization = () => {
  const client = getQueryClient()

  return useMutation({
    mutationKey: ['leave-organization'],
    mutationFn: LeaveOrganizationContract,
    onError: handleQueryError,
    onSuccess: () => {
      void client.invalidateQueries({
        queryKey: ['collection:organization'],
      })
    },
  })
}
