import { AcceptInvitationSchema } from '#/entities/organization/schemas/invitation/accept-invitation.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const AcceptInvitationContract = createServerFn({ method: 'POST' })
  .inputValidator(AcceptInvitationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.acceptInvitation({ body: data, headers })
  })
