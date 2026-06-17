import { CancelInvitationContract } from '#/entities/invitation/contracts/cancel-invitation.contract.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'

export const useCancelInvitation = () => {
  return useMutation({
    mutationKey: ['cancel-invitation'],
    mutationFn: CancelInvitationContract,
    onError: handleQueryError,
    onSuccess: () => {},
  })
}
