import { SignInContract } from '#/entities/authorization/contracts/sign-in.contract.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

export const useSignIn = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: ['signIn'],
    mutationFn: SignInContract,
    onError: errorHandler,
    onSuccess: () => {
      router.invalidate()
    },
  })
}
