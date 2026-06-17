import { workspace } from '#/app/server/models/organization/workspace.model.ts'
import type { Workspace } from '#/entities/organization/schemas/base.schema.ts'
import type { ListWorkspacesSchemaType } from '#/entities/workspace/schemas/list-workspaces.schema.ts'
import { createRepositoryAction } from '#/shared/lib/crate-repository-action/create-repository-action.ts'
import '@tanstack/react-start/server-only'
import { eq } from 'drizzle-orm'

export default createRepositoryAction<ListWorkspacesSchemaType, Workspace[]>(
  async ({ organizationId }, accessor) => {
    return accessor.query.workspace.findMany({
      where: eq(workspace.organizationId, organizationId),
    })
  },
)
