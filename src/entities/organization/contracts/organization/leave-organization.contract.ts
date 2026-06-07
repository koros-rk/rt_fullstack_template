import { LeaveOrganizationSchema } from '#/entities/organization/schemas/organization/leave-organization.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const LeaveOrganizationContract = createServerFn({ method: 'POST' })
  .inputValidator(LeaveOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.leaveOrganization({ body: data, headers })
  })
