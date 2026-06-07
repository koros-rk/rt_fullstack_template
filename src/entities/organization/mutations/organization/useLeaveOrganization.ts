import { getQueryClient } from '#/app/clients/query-client.ts'
import { LeaveOrganizationContract } from '#/entities/organization/contracts/organization/leave-organization.contract.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'

export const useLeaveOrganization = () => {
  const client = getQueryClient()

  return useMutation({
    mutationKey: ['leave-organization'],
    mutationFn: LeaveOrganizationContract,
    onError: errorHandler,
    onSuccess: () => {
      void client.invalidateQueries({
        queryKey: ['collection:organization'],
      })
    },
  })
}
