import { authClient } from '#/server/better-auth/auth-client.ts'
import { redirect } from '@tanstack/react-router'

export const isGuest = async () => {
  const [session, organization] = await Promise.all([
    authClient.getSession(),
    authClient.organization.getFullOrganization(),
  ])

  if (session.data !== null) {
    if (organization.data) {
      throw redirect({
        to: `/organizations/$organization`,
        params: { organization: organization.data.slug },
        replace: true,
      })
    } else {
      throw redirect({ to: `/organizations`, replace: true })
    }
  }
}
