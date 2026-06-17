import type { CreateWorkspaceSchemaType } from '#/entities/workspace/schemas/create-workspace.schema.ts'
import { WorkspaceAlreadyExistsError } from '#/entities/workspace/server/errors/workspace.errors.ts'
import { WorkspaceRepository } from '#/entities/workspace/server/repository/workspace.repository.ts'
import { createServiceAction } from '#/shared/lib/crate-service-action/create-service-action.ts'
import { SLUGIFY } from '#/shared/settings/slugify.ts'
import '@tanstack/react-start/server-only'
import slugify from 'slugify'

export default createServiceAction(
  async (payload: CreateWorkspaceSchemaType, tx) => {
    const slug = slugify(payload.name, SLUGIFY)
    const existed_workspace = await WorkspaceRepository.find(
      { by: 'slug', slug },
      tx,
    )

    if (existed_workspace !== null) {
      throw new WorkspaceAlreadyExistsError()
    }

    return await WorkspaceRepository.create({ ...payload, slug }, tx)
  },
)
