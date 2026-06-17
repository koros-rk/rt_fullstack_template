import { auth } from '#/app/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const ListOrganizationsContract = createServerFn({
  method: 'POST',
}).handler(() => {
  const headers = getRequestHeaders()
  return auth.api.listOrganizations({ headers })
})
