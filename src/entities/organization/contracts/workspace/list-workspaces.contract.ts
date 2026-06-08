import { ListWorkspacesSchema } from '#/entities/organization/schemas/workspace/list-workspaces.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { db } from '#/server/db'
import { workspace } from '#/server/models/organization/workspace.model.ts'
import { createMiddleware, createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'
import { eq } from 'drizzle-orm'

const RoleGuardMiddleware = createMiddleware({ type: 'function' }).server(
  async ({ next }) => {
    const headers = getRequestHeaders()

    const permisstion = await auth.api.hasPermission({
      headers,
      body: {
        permissions: {
          organization: ['update'],
        },
      },
    })

    console.log({ permisstion })

    return next()
  },
)

export const ListWorkspacesContract = createServerFn({ method: 'GET' })
  .middleware([RoleGuardMiddleware])
  .inputValidator(ListWorkspacesSchema)
  .handler(async ({ data }) => {
    return db
      .select()
      .from(workspace)
      .where(eq(workspace.organizationId, data.organizationId))
  })
