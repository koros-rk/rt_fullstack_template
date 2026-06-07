import { GetInvitationSchema } from '#/entities/organization/schemas/invitation/get-invitation.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const GetInvitationContract = createServerFn({ method: 'GET' })
  .inputValidator(GetInvitationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.getInvitation({ query: data, headers })
  })
