import { organization } from '#/server/models/organization/organization.model.ts'
import { boolean, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const organization_settings = pgTable('organization_settings', {
  organizationId: text('organization_id')
    .references(() => organization.id)
    .primaryKey()
    .unique()
    .notNull(),

  enabled: boolean('enabled').default(true),

  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})
