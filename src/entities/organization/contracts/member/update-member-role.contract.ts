import { UpdateMemberRoleSchema } from '#/entities/organization/schemas/member/update-member-role.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const UpdateMemberRoleContract = createServerFn({ method: 'POST' })
  .inputValidator(UpdateMemberRoleSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.updateMemberRole({ body: data, headers })
  })
