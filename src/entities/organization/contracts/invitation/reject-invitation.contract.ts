import { RejectInvitationSchema } from '#/entities/organization/schemas/invitation/reject-invitation.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const RejectInvitationContract = createServerFn({ method: 'POST' })
  .inputValidator(RejectInvitationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.rejectInvitation({ body: data, headers })
  })
