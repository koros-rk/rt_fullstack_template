import { auth } from '#/app/server/better-auth/auth.ts'
import { db } from '#/app/server/db'
import { user } from '#/app/server/models/authorization/user.model.ts'
import { workspace } from '#/app/server/models/organization/workspace.model.ts'
import { SLUGIFY } from '#/shared/settings/slugify.ts'
import { config } from 'dotenv'
import { eq } from 'drizzle-orm'
import slugify from 'slugify'

config({ path: ['.env.local', '.env'] })

export const SeedAdmin = async () => {
  console.log('Seeding admin...')
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.log('ADMIN_EMAIL and ADMIN_PASSWORD must be set')
    return
  }

  const admin = await db.query.user.findFirst({
    where: eq(user.email, ADMIN_EMAIL.toString()),
  })

  if (!admin) {
    const new_admin = await auth.api.signUpEmail({
      body: {
        email: ADMIN_EMAIL.toString(),
        password: ADMIN_PASSWORD.toString(),
        name: 'System Admin',
      },
    })

    const new_organization = await auth.api.createOrganization({
      body: {
        name: 'Admin Organization',
        slug: slugify('Admin Organization', SLUGIFY),
        keepCurrentActiveOrganization: false,
        userId: new_admin.user.id,
      },
    })

    const new_workspace = db.insert(workspace).values({
      slug: slugify('WS 1', SLUGIFY),
      organizationId: new_organization.id,
      name: 'Admin Workspace',
    })

    return {
      admin: admin,
      organization: new_organization,
      workspace: new_workspace,
    }
  } else {
    console.log('Admin already exists')
  }
}
