import { auth } from '#/app/server/better-auth/auth.ts'
import { CancelInvitationSchema } from '#/entities/invitation/schemas/cancel-invitation.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const CancelInvitationContract = createServerFn({ method: 'POST' })
  .validator(CancelInvitationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.cancelInvitation({ body: data, headers })
  })
