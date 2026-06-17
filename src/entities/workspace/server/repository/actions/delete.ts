import { workspace } from '#/app/server/models/organization/workspace.model.ts'
import type { Workspace } from '#/entities/organization/schemas/base.schema.ts'
import type { DeleteWorkspaceSchemaType } from '#/entities/workspace/schemas/delete-workspace.schema.ts'
import { createRepositoryAction } from '#/shared/lib/crate-repository-action/create-repository-action.ts'
import '@tanstack/react-start/server-only'
import { eq } from 'drizzle-orm'

export default createRepositoryAction<DeleteWorkspaceSchemaType, Workspace>(
  async (payload, accessor) => {
    const deleted = await accessor
      .delete(workspace)
      .where(eq(workspace.id, payload.id))
      .returning()

    return deleted[0]
  },
)
