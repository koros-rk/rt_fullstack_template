import type { SignUp } from '#/entities/authorization/schemas/sign-up.schema.ts'
import { authClient } from '#/server/better-auth/auth-client.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

export const useSignUp = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: ['signOut'],
    mutationFn: (data: SignUp) => {
      return authClient.signUp.email(data)
    },
    onError: errorHandler,
    onSuccess: () => {
      router.invalidate()
    },
  })
}
