import { authClient } from '#/server/better-auth/auth-client.ts'
import { redirect } from '@tanstack/react-router'

export const isAuthorized = async () => {
  const session = await authClient.getSession()
  if (session.data === null) {
    throw redirect({ to: '/auth/sign-in', replace: true })
  }
}
