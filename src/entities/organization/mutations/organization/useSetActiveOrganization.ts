import { getQueryClient } from '#/app/clients/query-client.ts'
import { SetActiveOrganizationContract } from '#/entities/organization/contracts/organization/set-active-organization.contract.ts'
import { OrganizationQuery } from '#/entities/organization/queries/organization/useOrganization.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'

export const useSetActiveOrganization = () => {
  return useMutation({
    mutationKey: ['set-active-organization'],
    mutationFn: SetActiveOrganizationContract,
    onError: errorHandler,
    onSuccess: () => {
      const query = OrganizationQuery()
      const client = getQueryClient()

      void client.invalidateQueries({ queryKey: query.queryKey })
    },
  })
}
