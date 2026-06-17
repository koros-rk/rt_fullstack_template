import type { ListWorkspacesSchemaType } from '#/entities/workspace/schemas/list-workspaces.schema.ts'
import { WorkspaceRepository } from '#/entities/workspace/server/repository/workspace.repository.ts'
import { createServiceAction } from '#/shared/lib/crate-service-action/create-service-action.ts'
import '@tanstack/react-start/server-only'

export default createServiceAction(
  async (payload: ListWorkspacesSchemaType, tx) => {
    return await WorkspaceRepository.list(payload, tx)
  },
)
