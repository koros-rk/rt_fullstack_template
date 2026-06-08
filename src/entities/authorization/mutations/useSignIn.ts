import type { SignIn } from '#/entities/authorization/schemas/sign-in.schema.ts'
import { authClient } from '#/server/better-auth/auth-client.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

export const useSignIn = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: ['signIn'],
    mutationFn: (data: SignIn) => {
      return authClient.signIn.email(data)
    },
    onError: errorHandler,
    onSuccess: () => {
      router.invalidate()
    },
  })
}
