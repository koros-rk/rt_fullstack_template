import { auth } from '#/app/server/better-auth/auth.ts'
import { RemoveMemberSchema } from '#/entities/member/schemas/remove-member.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const RemoveMemberContract = createServerFn({ method: 'POST' })
  .validator(RemoveMemberSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.removeMember({ body: data, headers })
  })
