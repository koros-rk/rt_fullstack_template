import type { DeleteWorkspaceSchemaType } from '#/entities/workspace/schemas/delete-workspace.schema.ts'
import { WorkspaceNotFoundError } from '#/entities/workspace/server/errors/workspace.errors.ts'
import { WorkspaceRepository } from '#/entities/workspace/server/repository/workspace.repository.ts'
import { createServiceAction } from '#/shared/lib/crate-service-action/create-service-action.ts'
import '@tanstack/react-start/server-only'

export default createServiceAction(
  async (payload: DeleteWorkspaceSchemaType, tx) => {
    const existed_workspace = await WorkspaceRepository.find(
      { by: 'id', id: payload.id },
      tx,
    )

    if (!existed_workspace) {
      throw new WorkspaceNotFoundError()
    }

    return await WorkspaceRepository.delete({ id: payload.id }, tx)
  },
)
