import { SetActiveOrganizationContract } from '#/entities/organization/contracts/organization/set-active-organization.contract.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'

export const useSetActiveOrganization = () => {
  return useMutation({
    mutationKey: ['set-active-organization'],
    mutationFn: SetActiveOrganizationContract,
    onError: errorHandler,
    onSuccess: () => {},
  })
}
