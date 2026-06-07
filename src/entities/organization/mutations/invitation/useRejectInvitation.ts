import { RejectInvitationContract } from '#/entities/organization/contracts/invitation/reject-invitation.contract.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'

export const useRejectInvitation = () => {
  return useMutation({
    mutationKey: ['reject-invitation'],
    mutationFn: RejectInvitationContract,
    onError: errorHandler,
    onSuccess: () => {},
  })
}
