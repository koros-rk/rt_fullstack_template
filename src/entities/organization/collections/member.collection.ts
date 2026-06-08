import { getQueryClient } from '#/app/clients/query-client.ts'
import { AddMemberContract } from '#/entities/organization/contracts/member/add-member.contract.ts'
import { ListMembersContract } from '#/entities/organization/contracts/member/list-members.contract.ts'
import { RemoveMemberContract } from '#/entities/organization/contracts/member/remove-member.contract.ts'
import { UpdateMemberRoleContract } from '#/entities/organization/contracts/member/update-member-role.contract.ts'
import { MemberSchema } from '#/entities/organization/schemas/base.schema.ts'
import type { ListMembers } from '#/entities/organization/schemas/member/list-members.schema.ts'
import { queryCollectionOptions } from '@tanstack/query-db-collection'
import { createCollection } from '@tanstack/react-db'

const OrganizationCollectionOptions = (data: ListMembers) =>
  queryCollectionOptions({
    queryClient: getQueryClient(),
    queryKey: ['collection:member', { data }],
    getKey: (item) => item.id,
    queryFn: () => ListMembersContract({ data }),
    schema: MemberSchema,
    onInsert: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((mutation) =>
          AddMemberContract({ data: mutation.modified }),
        ),
      )
    },

    onUpdate: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((mutation) =>
          UpdateMemberRoleContract({
            data: {
              organizationId: mutation.modified.organizationId,
              memberId: mutation.original.id,
              role: mutation.modified.role,
            },
          }),
        ),
      )
    },

    onDelete: async ({ transaction }) => {
      await Promise.all(
        transaction.mutations.map((mutation) =>
          RemoveMemberContract({
            data: { memberIdOrEmail: mutation.original.id },
          }),
        ),
      )
    },
  })

export const getMembersCollection = (data: ListMembers) =>
  createCollection(OrganizationCollectionOptions(data))
