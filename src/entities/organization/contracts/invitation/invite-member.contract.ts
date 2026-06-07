import { InviteMemberSchema } from '#/entities/organization/schemas/invitation/invite-member.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const InviteMemberContract = createServerFn({ method: 'POST' })
  .inputValidator(InviteMemberSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.createInvitation({ body: data, headers })
  })
