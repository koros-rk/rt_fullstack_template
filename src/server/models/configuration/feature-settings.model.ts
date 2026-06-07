import { boolean, pgTable, varchar } from 'drizzle-orm/pg-core'

export const feature_settings = pgTable('feature_settings', {
  key: varchar('key').notNull().primaryKey().unique(),
  enabled: boolean('enabled').default(true).notNull(),
})
