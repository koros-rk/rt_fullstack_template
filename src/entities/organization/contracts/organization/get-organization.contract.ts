import { GetOrganizationSchema } from '#/entities/organization/schemas/organization/get-organization.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const GetOrganizationContract = createServerFn({
  method: 'POST',
})
  .inputValidator(GetOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.getFullOrganization({ query: data, headers })
  })
