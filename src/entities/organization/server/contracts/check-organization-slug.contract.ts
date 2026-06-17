import { auth } from '#/app/server/better-auth/auth.ts'
import { CheckOrganizationSlugSchema } from '#/entities/organization/schemas/check-organization-slug.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const CheckOrganizationSlugContract = createServerFn({ method: 'POST' })
  .validator(CheckOrganizationSlugSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.checkOrganizationSlug({ body: data, headers })
  })
