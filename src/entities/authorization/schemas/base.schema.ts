import { user } from '#/app/server/models/authorization/user.model.ts'
import { createSelectSchema } from 'drizzle-zod'
import { z } from 'zod'

export const UserSchema = createSelectSchema(user, {
  id: z.uuidv7(),
  email: z.email(),
  image: z.url().nullable(),
})

export type User = z.output<typeof UserSchema>
