import { CancelInvitationSchema } from '#/entities/organization/schemas/invitation/cancel-invitation.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const CancelInvitationContract = createServerFn({ method: 'POST' })
  .inputValidator(CancelInvitationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.cancelInvitation({ body: data, headers })
  })
