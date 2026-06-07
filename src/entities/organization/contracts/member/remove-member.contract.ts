import { RemoveMemberSchema } from '#/entities/organization/schemas/member/remove-member.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const RemoveMemberContract = createServerFn({ method: 'POST' })
  .inputValidator(RemoveMemberSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.removeMember({ body: data, headers })
  })
