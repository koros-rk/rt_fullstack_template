import { auth } from '#/server/better-auth/auth.ts'
import { db } from '#/server/db'
import { user } from '#/server/models/authorization/user.model.ts'
import { SLUGIFY_OPTIONS } from '#/shared/settings/slugify-options.ts'
import { eq } from 'drizzle-orm'
import slugify from 'slugify'

const ADMIN_EMAIL = process.env.ADMIN_EMAIL
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD

export const authBootstrap = async () => {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return

  const admin = await db.query.user.findFirst({
    where: eq(user.email, ADMIN_EMAIL),
  })

  if (!admin) {
    const new_admin = await auth.api.signUpEmail({
      body: {
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        name: 'System Admin',
      },
    })

    const new_organization = await auth.api.createOrganization({
      body: {
        name: 'Admin Organization',
        slug: slugify('Admin Organization', SLUGIFY_OPTIONS),
        keepCurrentActiveOrganization: false,
        userId: new_admin.user.id,
      },
    })

    return { admin: admin, organization: new_organization }
  }

  return false
}
