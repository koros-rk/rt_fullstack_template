import { authClient } from '#/server/better-auth/auth-client.ts'
import { redirect } from '@tanstack/react-router'
import { createIsomorphicFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const isAuthorized = createIsomorphicFn()
  .client(async () => {
    const session = await authClient.getSession({
      fetchOptions: { credentials: 'include' },
    })

    if (session.data === null) {
      throw redirect({ to: '/auth/sign-in', replace: true })
    }
  })
  .server(async () => {
    const headers = getRequestHeaders()
    const session = await authClient.getSession({
      fetchOptions: { headers },
    })

    if (session.data === null) {
      throw redirect({ to: '/auth/sign-in', replace: true })
    }
  })
