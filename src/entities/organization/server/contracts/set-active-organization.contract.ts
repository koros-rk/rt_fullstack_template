import { auth } from '#/app/server/better-auth/auth.ts'
import { SetActiveOrganizationSchema } from '#/entities/organization/schemas/set-active-organization.schema.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const SetActiveOrganizationContract = createServerFn({ method: 'POST' })
  .validator(SetActiveOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.setActiveOrganization({ body: data, headers })
  })
