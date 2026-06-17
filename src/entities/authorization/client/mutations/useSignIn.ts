import { authClient } from '#/app/server/better-auth/auth-client.ts'
import type { SignIn } from '#/entities/authorization/schemas/sign-in.schema.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

export const useSignIn = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: ['signIn'],
    mutationFn: (data: SignIn) => {
      return authClient.signIn.email(data)
    },
    onError: handleQueryError,
    onSuccess: () => {
      router.invalidate()
    },
  })
}
