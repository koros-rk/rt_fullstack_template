import { CreateWorkspaceSchema } from '#/entities/organization/schemas/workspace/create-workspace.schema.ts'
import { db } from '#/server/db'
import { workspace } from '#/server/models/organization/workspace.model.ts'
import { SLUGIFY } from '#/shared/settings/slugify.ts'
import { createServerFn } from '@tanstack/react-start'
import slugify from 'slugify'
import { v7 } from 'uuid'

export const CreateWorkspaceContract = createServerFn({ method: 'POST' })
  .inputValidator(CreateWorkspaceSchema)
  .handler(async ({ data }) => {
    const slug = slugify(data.name, SLUGIFY)

    const created = await db
      .insert(workspace)
      .values({
        id: v7(),
        organizationId: data.organizationId,
        createdAt: new Date(),
        name: data.name,
        slug: slug,
      })
      .returning()

    return created[0]
  })
