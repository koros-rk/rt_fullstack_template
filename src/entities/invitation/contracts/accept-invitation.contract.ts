import { auth } from '#/app/server/better-auth/auth.ts'
import { AcceptInvitationSchema } from '#/entities/invitation/schemas/accept-invitation.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const AcceptInvitationContract = createServerFn({ method: 'POST' })
  .validator(AcceptInvitationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.acceptInvitation({ body: data, headers })
  })
