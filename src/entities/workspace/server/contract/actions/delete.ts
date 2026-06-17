import { getAuthorizedMiddleware } from '#/entities/authorization/server/middleware/authorized.middleware.ts'
import { getPermissionMiddleware } from '#/entities/organization/server/middleware/permission.middleware.ts'
import { DeleteWorkspaceSchema } from '#/entities/workspace/schemas/delete-workspace.schema.ts'
import { WorkspaceService } from '#/entities/workspace/server/service/workspace.service.ts'
import { withHandler } from '#/shared/lib/wth-services/with-handler.ts'
import { createServerFn } from '@tanstack/react-start'

export const DeleteWorkspaceContract = createServerFn({ method: 'POST' })
  .middleware([
    getAuthorizedMiddleware(),
    getPermissionMiddleware({ workspace: ['delete'] }),
  ])
  .validator(DeleteWorkspaceSchema)
  .handler(withHandler(({ data }) => WorkspaceService.delete(data)))
