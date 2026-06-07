import { CancelInvitationContract } from '#/entities/organization/contracts/invitation/cancel-invitation.contract.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'

export const useCancelInvitation = () => {
  return useMutation({
    mutationKey: ['cancel-invitation'],
    mutationFn: CancelInvitationContract,
    onError: errorHandler,
    onSuccess: () => {},
  })
}
