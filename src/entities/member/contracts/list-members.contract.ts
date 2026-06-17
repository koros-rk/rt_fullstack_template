import { auth } from '#/app/server/better-auth/auth.ts'
import { ListMembersSchema } from '#/entities/member/schemas/list-members.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const ListMembersContract = createServerFn({ method: 'GET' })
  .validator(ListMembersSchema)
  .handler(async ({ data }) => {
    const headers = getRequestHeaders()
    const result = await auth.api.listMembers({ query: data, headers })
    return result.members
  })
