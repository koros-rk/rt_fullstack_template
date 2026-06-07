import { GetInvitationContract } from '#/entities/organization/contracts/invitation/get-invitation.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const InvitationQuery = (id: string) =>
  queryOptions({
    queryKey: ['invitation', { id }],
    queryFn: ({ signal }) =>
      GetInvitationContract({
        data: { id },
        signal,
      }),
  })

export const useInvitation = (id: string) => {
  return useQuery(InvitationQuery(id))
}
