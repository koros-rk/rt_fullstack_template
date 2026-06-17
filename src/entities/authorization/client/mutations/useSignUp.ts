import { authClient } from '#/app/server/better-auth/auth-client.ts'
import type { SignUp } from '#/entities/authorization/schemas/sign-up.schema.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

export const useSignUp = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: ['signOut'],
    mutationFn: (data: SignUp) => {
      return authClient.signUp.email(data)
    },
    onError: handleQueryError,
    onSuccess: () => {
      router.invalidate()
    },
  })
}
