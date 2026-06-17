import { auth } from '#/app/server/better-auth/auth.ts'
import { LeaveOrganizationSchema } from '#/entities/organization/schemas/leave-organization.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const LeaveOrganizationContract = createServerFn({ method: 'POST' })
  .validator(LeaveOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.leaveOrganization({ body: data, headers })
  })
