import { db } from '#/server/db'
import { drizzleAdapter } from '@better-auth/drizzle-adapter'
import { betterAuth } from 'better-auth'
import { organization } from 'better-auth/plugins'
import { tanstackStartCookies } from 'better-auth/tanstack-start'
import { v7 } from 'uuid'

export const auth = betterAuth({
  plugins: [tanstackStartCookies(), organization()],
  emailAndPassword: { enabled: true, autoSignIn: true },
  database: drizzleAdapter(db, {
    transaction: true,
    provider: 'pg',
  }),
  advanced: {
    database: {
      generateId: () => v7(),
    },
  },
})
