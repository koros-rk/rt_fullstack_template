import { auth } from '#/app/server/better-auth/auth.ts'
import { CreateOrganizationSchema } from '#/entities/organization/schemas/create-organization.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const CreateOrganizationContract = createServerFn({ method: 'POST' })
  .validator(CreateOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.createOrganization({ body: data, headers })
  })
