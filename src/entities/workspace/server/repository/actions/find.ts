import { workspace } from '#/app/server/models/organization/workspace.model.ts'
import type { Workspace } from '#/entities/organization/schemas/base.schema.ts'
import type { GetWorkspaceSchemaType } from '#/entities/workspace/schemas/get-workspace.schema.ts'
import { createRepositoryAction } from '#/shared/lib/crate-repository-action/create-repository-action.ts'
import '@tanstack/react-start/server-only'
import { eq } from 'drizzle-orm'
import { match } from 'ts-pattern'

export default createRepositoryAction<GetWorkspaceSchemaType, Workspace | null>(
  async (payload, accessor) => {
    const condition = match(payload)
      .with({ by: 'slug' }, ({ slug }) => eq(workspace.slug, slug))
      .with({ by: 'id' }, ({ id }) => eq(workspace.id, id))
      .exhaustive()

    const result = await accessor.query.workspace.findFirst({
      where: condition,
    })

    return result ?? null
  },
)
