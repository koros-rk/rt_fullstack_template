import { authClient } from '#/server/better-auth/auth-client.ts'
import { errorHandler } from '#/shared/lib/error-handler/error-handler.ts'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

export const useSignOut = () => {
  const router = useRouter()

  return useMutation({
    mutationKey: ['signOut'],
    mutationFn: () => {
      return authClient.signOut()
    },
    onError: errorHandler,
    onSuccess: () => {
      router.invalidate()
    },
  })
}
