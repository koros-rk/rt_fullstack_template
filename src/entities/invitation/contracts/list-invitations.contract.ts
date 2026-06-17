import { auth } from '#/app/server/better-auth/auth.ts'
import { ListInvitationsSchema } from '#/entities/invitation/schemas/list-invitations.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const ListInvitationsContract = createServerFn({ method: 'GET' })
  .validator(ListInvitationsSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.listInvitations({ query: data, headers })
  })
