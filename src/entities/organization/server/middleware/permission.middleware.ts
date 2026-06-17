import type { statement } from '#/app/server/better-auth/auth-ac.ts'
import { auth } from '#/app/server/better-auth/auth.ts'
import { createMiddleware } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'
import { ReasonPhrases, StatusCodes } from 'http-status-codes'

interface GetPermissionMiddleware extends Partial<{
  [K in keyof typeof statement]: (typeof statement)[K][number][]
}> {}

export const getPermissionMiddleware = (permissions: GetPermissionMiddleware) =>
  createMiddleware({ type: 'function' }).server(async ({ next }) => {
    const headers = getRequestHeaders()

    const active_organization = await auth.api.getFullOrganization({ headers })
    if (!active_organization)
      return Promise.reject({
        reason: 'NO ACTIVE ORGANIZATION',
        status: StatusCodes.FORBIDDEN,
      })

    const permission = await auth.api.hasPermission({
      headers: getRequestHeaders(),
      body: { permissions },
    })

    if (!permission.success) {
      return Promise.reject({
        reason: ReasonPhrases.FORBIDDEN,
        status: StatusCodes.FORBIDDEN,
      })
    }

    return next()
  })
