import type { GetOrganization } from '#/entities/organization/schemas/get-organization.schema.ts'
import { GetActiveMemberRoleContract } from '#/entities/organization/server/contracts/get-active-member-role.contract.ts'
import { GetOrganizationContract } from '#/entities/organization/server/contracts/get-organization.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const OrganizationQuery = (data?: GetOrganization) =>
  queryOptions({
    queryKey: ['organization', { data }],
    queryFn: async () => {
      const organization = await GetOrganizationContract({ data })
      const { role } = await GetActiveMemberRoleContract()

      return { organization, role }
    },
  })

export const useOrganization = (data?: GetOrganization) => {
  return useQuery(OrganizationQuery(data))
}
