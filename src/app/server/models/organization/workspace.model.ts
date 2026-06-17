import { organization } from '#/app/server/models/organization/organization.model.ts'
import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { v7 } from 'uuid'

export const workspace = pgTable('workspace', {
  id: uuid('id')
    .$defaultFn(() => v7())
    .primaryKey()
    .defaultRandom(),

  organizationId: uuid('organization_id')
    .notNull()
    .references(() => organization.id),

  name: text('name').notNull(),

  slug: text('slug').unique().notNull(),

  createdAt: timestamp('created_at').defaultNow().notNull(),
})
