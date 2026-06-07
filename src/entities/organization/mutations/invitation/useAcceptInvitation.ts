import { AcceptInvitationContract } from '#/entities/organization/contracts/invitation/accept-invitation.contract.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'

export const useAcceptInvitation = () => {
  return useMutation({
    mutationKey: ['accept-invitation'],
    mutationFn: AcceptInvitationContract,
    onError: errorHandler,
    onSuccess: () => {},
  })
}
