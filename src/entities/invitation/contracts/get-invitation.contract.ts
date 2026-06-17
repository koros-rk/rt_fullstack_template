import { auth } from '#/app/server/better-auth/auth.ts'
import { GetInvitationSchema } from '#/entities/invitation/schemas/get-invitation.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const GetInvitationContract = createServerFn({ method: 'GET' })
  .validator(GetInvitationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.getInvitation({ query: data, headers })
  })
