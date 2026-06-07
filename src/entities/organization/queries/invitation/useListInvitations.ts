import { ListInvitationsContract } from '#/entities/organization/contracts/invitation/list-invitations.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const ListInvitationsQuery = (organizationId: string) =>
  queryOptions({
    queryKey: ['invitations', { organizationId }],
    queryFn: ({ signal }) =>
      ListInvitationsContract({
        data: { organizationId },
        signal,
      }),
  })

export const useListInvitations = (organizationId: string) => {
  return useQuery(ListInvitationsQuery(organizationId))
}
