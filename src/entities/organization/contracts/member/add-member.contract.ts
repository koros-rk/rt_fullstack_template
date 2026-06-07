import { AddMemberSchema } from '#/entities/organization/schemas/member/add-member.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const AddMemberContract = createServerFn({ method: 'POST' })
  .inputValidator(AddMemberSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.addMember({ body: data, headers })
  })
