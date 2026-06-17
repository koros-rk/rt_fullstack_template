import { auth } from '#/app/server/better-auth/auth.ts'
import { GetOrganizationSchema } from '#/entities/organization/schemas/get-organization.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const GetOrganizationContract = createServerFn({ method: 'POST' })
  .validator(GetOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.getFullOrganization({ query: data, headers })
  })
