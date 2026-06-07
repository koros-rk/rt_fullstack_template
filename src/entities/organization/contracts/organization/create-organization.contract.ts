import { CreateOrganizationSchema } from '#/entities/organization/schemas/organization/create-organization.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const CreateOrganizationContract = createServerFn({ method: 'POST' })
  .inputValidator(CreateOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.createOrganization({ body: data, headers })
  })
