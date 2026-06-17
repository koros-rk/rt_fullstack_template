import { getAuthorizedMiddleware } from '#/entities/authorization/server/middleware/authorized.middleware.ts'
import { getPermissionMiddleware } from '#/entities/organization/server/middleware/permission.middleware.ts'
import { UpdateWorkspaceSchema } from '#/entities/workspace/schemas/update-workspace.schema.ts'
import { WorkspaceService } from '#/entities/workspace/server/service/workspace.service.ts'
import { withHandler } from '#/shared/lib/wth-services/with-handler.ts'
import { createServerFn } from '@tanstack/react-start'

export const UpdateWorkspaceContract = createServerFn({ method: 'POST' })
  .middleware([
    getAuthorizedMiddleware(),
    getPermissionMiddleware({ workspace: ['update'] }),
  ])
  .validator(UpdateWorkspaceSchema)
  .handler(withHandler(({ data }) => WorkspaceService.update(data)))
