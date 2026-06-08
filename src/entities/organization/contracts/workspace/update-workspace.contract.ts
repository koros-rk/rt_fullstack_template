import { UpdateWorkspaceSchema } from '#/entities/organization/schemas/workspace/update-workspace.schema.ts'
import { db } from '#/server/db'
import { workspace } from '#/server/models/organization/workspace.model.ts'
import { SLUGIFY } from '#/shared/settings/slugify.ts'
import { createServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'
import slugify from 'slugify'

export const UpdateWorkspaceContract = createServerFn({ method: 'POST' })
  .inputValidator(UpdateWorkspaceSchema)
  .handler(async ({ data }) => {
    const slug = slugify(data.name, SLUGIFY)

    const created = await db
      .update(workspace)
      .set({ name: data.name, slug: slug })
      .where(eq(workspace.id, data.id))
      .returning()

    return created[0]
  })
