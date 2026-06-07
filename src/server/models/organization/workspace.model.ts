import { organization } from '#/server/models/organization/organization.model.ts'
import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const workspace = pgTable('workspace', {
  id: text('id').primaryKey(),

  organizationId: text('organization_id')
    .notNull()
    .references(() => organization.id),

  name: text('name').notNull(),

  slug: text('slug').notNull(),

  createdAt: timestamp('created_at').defaultNow().notNull(),
})
