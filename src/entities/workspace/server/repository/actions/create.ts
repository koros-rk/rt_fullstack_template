import { workspace } from '#/app/server/models/organization/workspace.model.ts'
import type { Workspace } from '#/entities/organization/schemas/base.schema.ts'
import { createRepositoryAction } from '#/shared/lib/crate-repository-action/create-repository-action.ts'
import '@tanstack/react-start/server-only'

export default createRepositoryAction<typeof workspace.$inferInsert, Workspace>(
  async (payload, accessor) => {
    const inserted = await accessor
      .insert(workspace)
      .values(payload)
      .returning()
    return inserted[0]
  },
)
