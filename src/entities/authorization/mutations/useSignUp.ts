import { SignUpContract } from '#/entities/authorization/contracts/sign-up.contract.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

export const useSignUp = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: ['signOut'],
    mutationFn: SignUpContract,
    onError: errorHandler,
    onSuccess: () => {
      router.navigate({ to: '/auth/sign-in', replace: true })
    },
  })
}
