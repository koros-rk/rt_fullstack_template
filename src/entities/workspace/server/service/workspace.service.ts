import create from '#/entities/workspace/server/service/actions/create.ts'
import deleteFn from '#/entities/workspace/server/service/actions/delete.ts'
import find from '#/entities/workspace/server/service/actions/find.ts'
import list from '#/entities/workspace/server/service/actions/list.ts'
import update from '#/entities/workspace/server/service/actions/update.ts'
import '@tanstack/react-start/server-only'

export const WorkspaceService = {
  create,
  update,
  delete: deleteFn,
  list,
  find,
}
