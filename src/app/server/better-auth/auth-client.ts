import { ac, admin, member, owner } from '#/app/server/better-auth/auth-ac.ts'
import { organizationClient } from 'better-auth/client/plugins'
import { createAuthClient } from 'better-auth/react'

export const authClient = createAuthClient({
  plugins: [organizationClient({ ac, roles: { owner, admin, member } })],
})
