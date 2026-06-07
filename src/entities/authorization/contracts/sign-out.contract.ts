import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const SignOutContract = createServerFn({ method: 'POST' }).handler(
  () => {
    const headers = getRequestHeaders()
    return auth.api.signOut({ headers })
  },
)
