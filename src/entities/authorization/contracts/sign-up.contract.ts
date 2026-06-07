import { SignUpSchema } from '#/entities/authorization/schemas/sign-up.schema.ts'
import { auth } from '#/server/better-auth/auth.ts'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'

export const SignUpContract = createServerFn({ method: 'POST' })
  .inputValidator(SignUpSchema)
  .handler(({ data }) => {
    const headers = getRequestHeaders()
    return auth.api.signUpEmail({ body: data, headers })
  })
