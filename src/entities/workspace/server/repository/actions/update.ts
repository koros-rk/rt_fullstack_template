import { workspace } from '#/app/server/models/organization/workspace.model.ts'
import type { Workspace } from '#/entities/organization/schemas/base.schema.ts'
import { createRepositoryAction } from '#/shared/lib/crate-repository-action/create-repository-action.ts'
import '@tanstack/react-start/server-only'
import { eq, or } from 'drizzle-orm'

export default createRepositoryAction<
  Pick<Required<typeof workspace.$inferInsert>, 'id' | 'slug' | 'name'>,
  Workspace
>(async (payload, accessor) => {
  const updated = await accessor
    .update(workspace)
    .set({ name: payload.name, slug: payload.slug })
    .where(or(eq(workspace.id, payload.id), eq(workspace.slug, payload.slug)))
    .returning()

  return updated[0]
})
