import { user } from '#/server/models/authorization/user.model.ts'
import { pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core'

export const user_settings = pgTable('user_settings', {
  userId: text('user_id')
    .references(() => user.id)
    .primaryKey()
    .unique()
    .notNull(),

  language: varchar('language').notNull(),
  timezone: varchar('timezone').notNull(),
  theme: varchar('theme').notNull(),

  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})
