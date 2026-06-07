import { InviteMemberContract } from '#/entities/organization/contracts/invitation/invite-member.contract.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'

export const useSendInvitation = () => {
  return useMutation({
    mutationKey: ['send-invitation'],
    mutationFn: InviteMemberContract,
    onError: errorHandler,
    onSuccess: () => {},
  })
}
