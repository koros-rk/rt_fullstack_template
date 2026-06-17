import { ListInvitationsContract } from '#/entities/invitation/contracts/list-invitations.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const ListInvitationsQuery = (organizationId: string) =>
  queryOptions({
    queryKey: ['invitations', { organizationId }],
    queryFn: () =>
      ListInvitationsContract({
        data: { organizationId },
      }),
  })

export const useListInvitations = (organizationId: string) => {
  return useQuery(ListInvitationsQuery(organizationId))
}
