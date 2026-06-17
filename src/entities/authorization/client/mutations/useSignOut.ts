import { authClient } from '#/app/server/better-auth/auth-client.ts'
import { handleQueryError } from '#/shared/lib/error-handler/handle-query-error.ts'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

export const useSignOut = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: ['signOut'],
    mutationFn: () => {
      return authClient.signOut()
    },
    onError: handleQueryError,
    onSuccess: () => {
      router.invalidate()
    },
  })
}
