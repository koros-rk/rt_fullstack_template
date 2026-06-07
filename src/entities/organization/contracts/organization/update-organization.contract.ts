import { UpdateOrganizationSchema } from '#/entities/organization/schemas/organization/update-organization.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const UpdateOrganizationContract = createServerFn({ method: 'POST' })
  .inputValidator(UpdateOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.updateOrganization({ body: data, headers })
  })
