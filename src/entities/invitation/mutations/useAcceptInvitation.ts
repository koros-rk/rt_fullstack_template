import { AcceptInvitationContract } from '#/entities/invitation/contracts/accept-invitation.contract.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'

export const useAcceptInvitation = () => {
  return useMutation({
    mutationKey: ['accept-invitation'],
    mutationFn: AcceptInvitationContract,
    onError: handleQueryError,
    onSuccess: () => {},
  })
}
