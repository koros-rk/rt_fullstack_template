import { getAuthorizedMiddleware } from '#/entities/authorization/server/middleware/authorized.middleware.ts'
import { GetWorkspaceSchema } from '#/entities/workspace/schemas/get-workspace.schema.ts'
import { WorkspaceService } from '#/entities/workspace/server/service/workspace.service.ts'
import { withHandler } from '#/shared/lib/wth-services/with-handler.ts'
import { createServerFn } from '@tanstack/react-start'

export const FindWorkspaceContract = createServerFn({ method: 'GET' })
  .middleware([getAuthorizedMiddleware()])
  .validator(GetWorkspaceSchema)
  .handler(withHandler(({ data }) => WorkspaceService.find(data)))
