import { getQueryClient } from '#/app/clients/query-client.ts'
import { authClient } from '#/app/server/better-auth/auth-client.ts'
import { OrganizationQuery } from '#/entities/organization/client/queries/useOrganization.ts'
import type { SetActiveOrganization } from '#/entities/organization/schemas/set-active-organization.schema.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'

export const useSetActiveOrganization = () => {
  return useMutation({
    mutationKey: ['set-active-organization'],
    mutationFn: (data: SetActiveOrganization) => {
      return authClient.organization.setActive(data)
    },
    onError: handleQueryError,
    onSuccess: () => {
      const query = OrganizationQuery()
      const client = getQueryClient()

      void client.invalidateQueries({ queryKey: query.queryKey })
    },
  })
}
