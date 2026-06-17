import { ListOrganizationsContract } from '#/entities/organization/server/contracts/list-organizations.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const ListOrganizationsQuery = () =>
  queryOptions({
    queryKey: ['organizations'],
    queryFn: ListOrganizationsContract,
  })

export const useListOrganizations = () => {
  return useQuery(ListOrganizationsQuery())
}
