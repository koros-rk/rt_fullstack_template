import { CheckOrganizationSlugSchema } from '#/entities/organization/schemas/organization/check-organization-slug.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const CheckOrganizationSlugContract = createServerFn({ method: 'POST' })
  .inputValidator(CheckOrganizationSlugSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.checkOrganizationSlug({ body: data, headers })
  })
