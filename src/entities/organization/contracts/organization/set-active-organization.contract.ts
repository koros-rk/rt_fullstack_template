import { SetActiveOrganizationSchema } from '#/entities/organization/schemas/organization/set-active-organization.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const SetActiveOrganizationContract = createServerFn({ method: 'POST' })
  .inputValidator(SetActiveOrganizationSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.setActiveOrganization({ body: data, headers })
  })
