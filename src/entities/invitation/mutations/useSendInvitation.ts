import { InviteMemberContract } from '#/entities/invitation/contracts/invite-member.contract.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'

export const useSendInvitation = () => {
  return useMutation({
    mutationKey: ['send-invitation'],
    mutationFn: InviteMemberContract,
    onError: handleQueryError,
    onSuccess: () => {},
  })
}
