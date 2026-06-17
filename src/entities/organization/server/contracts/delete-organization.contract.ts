import { auth } from '#/app/server/better-auth/auth.ts'
import { DeleteOrganizationSchema } from '#/entities/organization/schemas/delete-organization.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const DeleteOrganizationContract = createServerFn({ method: 'POST' })
  .validator(DeleteOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.deleteOrganization({ body: data, headers })
  })
