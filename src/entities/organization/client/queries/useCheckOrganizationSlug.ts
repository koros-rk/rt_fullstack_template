import { CheckOrganizationSlugContract } from '#/entities/organization/server/contracts/check-organization-slug.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

const CheckOrganizationSlugQuery = (slug: string) =>
  queryOptions({
    queryKey: ['check-organization-slug', { slug }],
    queryFn: () =>
      CheckOrganizationSlugContract({
        data: { slug },
      }),
  })

export const useCheckOrganizationSlug = (slug: string) => {
  return useQuery(CheckOrganizationSlugQuery(slug))
}
