import { DeleteOrganizationSchema } from '#/entities/organization/schemas/organization/delete-organization.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const DeleteOrganizationContract = createServerFn({ method: 'POST' })
  .inputValidator(DeleteOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.deleteOrganization({ body: data, headers })
  })
