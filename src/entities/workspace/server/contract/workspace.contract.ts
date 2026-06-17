import { CreateWorkspaceContract } from '#/entities/workspace/server/contract/actions/create.ts'
import { DeleteWorkspaceContract } from '#/entities/workspace/server/contract/actions/delete.ts'
import { FindWorkspaceContract } from '#/entities/workspace/server/contract/actions/find.ts'
import { ListWorkspacesContract } from '#/entities/workspace/server/contract/actions/list.ts'
import { UpdateWorkspaceContract } from '#/entities/workspace/server/contract/actions/update.ts'

export const WorkspaceContract = {
  create: CreateWorkspaceContract,
  update: UpdateWorkspaceContract,
  delete: DeleteWorkspaceContract,
  find: FindWorkspaceContract,
  list: ListWorkspacesContract,
}
