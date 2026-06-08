import { DeleteWorkspaceSchema } from '#/entities/organization/schemas/workspace/delete-workspace.schema.ts'
import { db } from '#/server/db'
import { workspace } from '#/server/models/organization/workspace.model.ts'
import { createServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'

export const DeleteWorkspaceContract = createServerFn({ method: 'POST' })
  .inputValidator(DeleteWorkspaceSchema)
  .handler(async ({ data }) => {
    const created = await db
      .delete(workspace)
      .where(eq(workspace.id, data.id))
      .returning()

    return created[0]
  })
