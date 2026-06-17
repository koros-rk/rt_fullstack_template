import { auth } from '#/app/server/better-auth/auth.ts'
import { InviteMemberSchema } from '#/entities/invitation/schemas/invite-member.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const InviteMemberContract = createServerFn({ method: 'POST' })
  .validator(InviteMemberSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.createInvitation({ body: data, headers })
  })
