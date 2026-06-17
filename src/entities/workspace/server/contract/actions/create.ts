import { getAuthorizedMiddleware } from '#/entities/authorization/server/middleware/authorized.middleware.ts'
import { getPermissionMiddleware } from '#/entities/organization/server/middleware/permission.middleware.ts'
import { CreateWorkspaceSchema } from '#/entities/workspace/schemas/create-workspace.schema.ts'
import { WorkspaceService } from '#/entities/workspace/server/service/workspace.service.ts'
import { withHandler } from '#/shared/lib/wth-services/with-handler.ts'
import { createServerFn } from '@tanstack/react-start'

export const CreateWorkspaceContract = createServerFn({ method: 'POST' })
  .middleware([
    getAuthorizedMiddleware(),
    getPermissionMiddleware({ workspace: ['create'] }),
  ])
  .validator(CreateWorkspaceSchema)
  .handler(withHandler(({ data }) => WorkspaceService.create(data)))
