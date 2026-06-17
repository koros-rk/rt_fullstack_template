import { auth } from '#/app/server/better-auth/auth.ts'
import { UpdateOrganizationSchema } from '#/entities/organization/schemas/update-organization.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const UpdateOrganizationContract = createServerFn({ method: 'POST' })
  .validator(UpdateOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.updateOrganization({ body: data, headers })
  })
