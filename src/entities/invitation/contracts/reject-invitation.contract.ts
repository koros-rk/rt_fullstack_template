import { auth } from '#/app/server/better-auth/auth.ts'
import { RejectInvitationSchema } from '#/entities/invitation/schemas/reject-invitation.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const RejectInvitationContract = createServerFn({ method: 'POST' })
  .validator(RejectInvitationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.rejectInvitation({ body: data, headers })
  })
