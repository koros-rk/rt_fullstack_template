import { ListMembersSchema } from '#/entities/organization/schemas/member/list-members.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const ListMembersContract = createServerFn({ method: 'GET' })
  .inputValidator(ListMembersSchema)
  .handler(async ({ data }) => {
    const headers = getRequestHeaders()
    const result = await auth.api.listMembers({ query: data, headers })
    return result.members
  })
