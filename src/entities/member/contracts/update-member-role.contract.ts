import { auth } from '#/app/server/better-auth/auth.ts'
import { UpdateMemberRoleSchema } from '#/entities/member/schemas/update-member-role.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const UpdateMemberRoleContract = createServerFn({ method: 'POST' })
  .validator(UpdateMemberRoleSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.updateMemberRole({ body: data, headers })
  })
