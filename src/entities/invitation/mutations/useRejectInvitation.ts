import { RejectInvitationContract } from '#/entities/invitation/contracts/reject-invitation.contract.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'

export const useRejectInvitation = () => {
  return useMutation({
    mutationKey: ['reject-invitation'],
    mutationFn: RejectInvitationContract,
    onError: handleQueryError,
    onSuccess: () => {},
  })
}
