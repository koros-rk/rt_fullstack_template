import { GetInvitationContract } from '#/entities/invitation/contracts/get-invitation.contract.ts'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const InvitationQuery = (id: string) =>
  queryOptions({
    queryKey: ['invitation', { id }],
    queryFn: () =>
      GetInvitationContract({
        data: { id },
      }),
  })

export const useInvitation = (id: string) => {
  return useQuery(InvitationQuery(id))
}
