import { auth } from '#/app/server/better-auth/auth.ts'
import { AddMemberSchema } from '#/entities/member/schemas/add-member.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const AddMemberContract = createServerFn({ method: 'POST' })
  .validator(AddMemberSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.addMember({ body: data, headers })
  })
