import type { UpdateWorkspaceSchemaType } from '#/entities/workspace/schemas/update-workspace.schema.ts'
import { WorkspaceNotFoundError } from '#/entities/workspace/server/errors/workspace.errors.ts'
import { WorkspaceRepository } from '#/entities/workspace/server/repository/workspace.repository.ts'
import { createServiceAction } from '#/shared/lib/crate-service-action/create-service-action.ts'
import { SLUGIFY } from '#/shared/settings/slugify.ts'
import '@tanstack/react-start/server-only'
import slugify from 'slugify'

export default createServiceAction(
  async (payload: UpdateWorkspaceSchemaType, tx) => {
    const existed_workspace = await WorkspaceRepository.find(
      { by: 'id', id: payload.id },
      tx,
    )

    if (!existed_workspace) {
      throw new WorkspaceNotFoundError()
    }

    const slug = slugify(payload.name, SLUGIFY)
    const prepared_payload = { ...payload, slug }

    return await WorkspaceRepository.update(prepared_payload, tx)
  },
)
