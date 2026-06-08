import { PasswordSchema } from '#/shared/schemas/password.schema.ts'
import { z } from 'zod'

export const SignInSchema = z.object({
  email: z.email(),
  password: PasswordSchema,
  rememberMe: z.boolean().optional(),
  callbackUrl: z.httpUrl().optional(),
})

export type SignIn = z.infer<typeof SignInSchema>
