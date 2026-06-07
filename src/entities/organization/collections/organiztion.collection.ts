import { getQueryClient } from '#/app/clients/query-client.ts'
import { CreateOrganizationContract } from '#/entities/organization/contracts/organization/create-organization.contract.ts'
import { DeleteOrganizationContract } from '#/entities/organization/contracts/organization/delete-organization.contract.ts'
import { ListOrganizationsContract } from '#/entities/organization/contracts/organization/list-organizations.contract.ts'
import { UpdateOrganizationContract } from '#/entities/organization/contracts/organization/update-organization.contract.ts'
import { OrganizationSchema } from '#/entities/organization/schemas/base.schema.ts'
import { queryCollectionOptions } from '@tanstack/query-db-collection'
import { createCollection } from '@tanstack/react-db'

const OrganizationCollectionOptions = () =>
  queryCollectionOptions({
    queryClient: getQueryClient(),
    queryKey: ['collection:organization'],
    getKey: (item) => item.id,
    queryFn: ListOrganizationsContract,
    schema: OrganizationSchema,
    onInsert: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((mutation) =>
          CreateOrganizationContract({ data: mutation.modified }),
        ),
      )
    },

    onUpdate: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((mutation) =>
          UpdateOrganizationContract({
            data: {
              organizationId: mutation.original.id,
              data: mutation.modified,
            },
          }),
        ),
      )
    },

    onDelete: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((mutation) =>
          DeleteOrganizationContract({
            data: { organizationId: mutation.original.id },
          }),
        ),
      )
    },
  })

export const getOrganizationCollection = () =>
  createCollection(OrganizationCollectionOptions())
