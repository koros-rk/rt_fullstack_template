import { getQueryClient } from '#/app/clients/query-client.ts'
import { CreateWorkspaceContract } from '#/entities/organization/contracts/workspace/create-workspace.contract.ts'
import { DeleteWorkspaceContract } from '#/entities/organization/contracts/workspace/delete-workspace.contract.ts'
import { ListWorkspacesContract } from '#/entities/organization/contracts/workspace/list-workspaces.contract.ts'
import { UpdateWorkspaceContract } from '#/entities/organization/contracts/workspace/update-workspace.contract.ts'
import { WorkspaceSchema } from '#/entities/organization/schemas/base.schema.ts'
import { queryCollectionOptions } from '@tanstack/query-db-collection'
import { createCollection } from '@tanstack/react-db'

const WorkspaceCollectionOptions = (organizationId: string) =>
  queryCollectionOptions({
    queryClient: getQueryClient(),
    queryKey: ['collection:workspace', { organizationId }],
    getKey: (item) => item.id,
    queryFn: () => ListWorkspacesContract({ data: { organizationId } }),
    schema: WorkspaceSchema,
    onInsert: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((mutation) =>
          CreateWorkspaceContract({ data: mutation.modified }),
        ),
      )
    },

    onUpdate: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((mutation) =>
          UpdateWorkspaceContract({
            data: {
              id: mutation.original.id,
              name: mutation.modified.name,
            },
          }),
        ),
      )
    },

    onDelete: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((mutation) =>
          DeleteWorkspaceContract({
            data: { id: mutation.original.id },
          }),
        ),
      )
    },
  })

export const getWorkspaceCollection = (organizationId: string) =>
  createCollection(WorkspaceCollectionOptions(organizationId))
