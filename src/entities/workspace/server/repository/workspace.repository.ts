import '@tanstack/react-start/server-only'
import create from './actions/create.ts'
import deleteFn from './actions/delete.ts'
import find from './actions/find.ts'
import list from './actions/list.ts'
import update from './actions/update.ts'

export const WorkspaceRepository = {
  create,
  update,
  delete: deleteFn,
  list,
  find,
}
