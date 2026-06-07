import { SignInSchema } from '#/entities/authorization/schemas/sign-in.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const SignInContract = createServerFn({ method: 'POST' })
  .inputValidator(SignInSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.signInEmail({ body: data, headers })
  })
