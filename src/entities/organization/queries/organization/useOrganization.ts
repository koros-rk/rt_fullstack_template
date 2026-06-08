import { GetOrganizationContract } from '#/entities/organization/contracts/organization/get-organization.contract.ts'
import type { GetOrganization } from '#/entities/organization/schemas/organization/get-organization.schema.ts'
import { authClient } from '#/server/better-auth/auth-client.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const OrganizationQuery = (data?: GetOrganization) =>
  queryOptions({
    queryKey: ['organization', { data }],
    queryFn: async ({ signal }) => {
      const organization = await GetOrganizationContract({ data, signal })
      const role = await authClient.organization.getActiveMemberRole()

      return { organization, role: role.data?.role }
    },
  })

export const useOrganization = (data?: GetOrganization) => {
  return useQuery(OrganizationQuery(data))
}
