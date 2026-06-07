import { CheckOrganizationSlugContract } from '#/entities/organization/contracts/organization/check-organization-slug.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

const CheckOrganizationSlugQuery = (slug: string) =>
  queryOptions({
    queryKey: ['check-organization-slug', { slug }],
    queryFn: ({ signal }) =>
      CheckOrganizationSlugContract({
        data: { slug },
        signal,
      }),
  })

export const useCheckOrganizationSlug = (slug: string) => {
  return useQuery(CheckOrganizationSlugQuery(slug))
}
