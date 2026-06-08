import { GetWorkspaceSchema } from '#/entities/organization/schemas/workspace/get-workspace.schema.ts'
import { db } from '#/server/db'
import { workspace } from '#/server/models/organization/workspace.model.ts'
import { createServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'
import { match } from 'ts-pattern'

export const GetWorkspaceContract = createServerFn({ method: 'GET' })
  .inputValidator(GetWorkspaceSchema)
  .handler(async ({ data }) => {
    const condition = match(data)
      .with({ by: 'id' }, ({ id }) => eq(workspace.id, id))
      .with({ by: 'slug' }, ({ slug }) => eq(workspace.slug, slug))
      .exhaustive()

    return db.select().from(workspace).where(condition).limit(1)
  })
