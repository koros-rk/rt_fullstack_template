import { SignOutContract } from '#/entities/authorization/contracts/sign-out.contract.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

export const useSignOut = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: ['signOut'],
    mutationFn: SignOutContract,
    onError: errorHandler,
    onSuccess: () => {
      router.invalidate()
    },
  })
}
