import type { GetWorkspaceSchemaType } from '#/entities/workspace/schemas/get-workspace.schema.ts'
import { WorkspaceNotFoundError } from '#/entities/workspace/server/errors/workspace.errors.ts'
import { WorkspaceRepository } from '#/entities/workspace/server/repository/workspace.repository.ts'
import { createServiceAction } from '#/shared/lib/crate-service-action/create-service-action.ts'
import '@tanstack/react-start/server-only'

export default createServiceAction(
  async (payload: GetWorkspaceSchemaType, tx) => {
    const existed_workspace = await WorkspaceRepository.find(payload, tx)

    if (!existed_workspace) {
      throw new WorkspaceNotFoundError()
    }

    return existed_workspace
  },
)
