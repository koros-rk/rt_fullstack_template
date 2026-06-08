import { PasswordSchema } from '#/shared/schemas/password.schema.ts'
import { z } from 'zod'

export const SignUpSchema = z.object({
  name: z.string().min(3).max(255),
  email: z.email(),
  password: PasswordSchema,
  image: z.httpUrl().optional(),
  callbackURL: z.httpUrl().optional(),
})

export type SignUp = z.infer<typeof SignUpSchema>
