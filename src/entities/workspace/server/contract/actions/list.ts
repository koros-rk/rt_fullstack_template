import { getAuthorizedMiddleware } from '#/entities/authorization/server/middleware/authorized.middleware.ts'
import { ListWorkspacesSchema } from '#/entities/workspace/schemas/list-workspaces.schema.ts'
import { WorkspaceService } from '#/entities/workspace/server/service/workspace.service.ts'
import { withHandler } from '#/shared/lib/wth-services/with-handler.ts'
import { createServerFn } from '@tanstack/react-start'

export const ListWorkspacesContract = createServerFn({ method: 'GET' })
  .middleware([getAuthorizedMiddleware()])
  .validator(ListWorkspacesSchema)
  .handler(withHandler(({ data }) => WorkspaceService.list(data)))
