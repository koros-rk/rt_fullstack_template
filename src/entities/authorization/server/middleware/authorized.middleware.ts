import { auth } from '#/app/server/better-auth/auth.ts'
import { createMiddleware } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'
import { ReasonPhrases, StatusCodes } from 'http-status-codes'

export const getAuthorizedMiddleware = () =>
  createMiddleware().server(async ({ next }) => {
    const headers = getRequestHeaders()
    const session = await auth.api.getSession({
      headers: headers,
    })

    if (!session?.session) {
      return Promise.reject({
        reason: ReasonPhrases.UNAUTHORIZED,
        status: StatusCodes.UNAUTHORIZED,
      })
    }

    return next()
  })
