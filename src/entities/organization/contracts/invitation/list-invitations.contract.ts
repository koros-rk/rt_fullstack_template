import { ListInvitationsSchema } from '#/entities/organization/schemas/invitation/list-invitations.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const ListInvitationsContract = createServerFn({ method: 'GET' })
  .inputValidator(ListInvitationsSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.listInvitations({ query: data, headers })
  })
