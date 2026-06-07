import { workspace } from '#/server/models/organization/workspace.model.ts'
import { boolean, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const workspace_settings = pgTable('workspace_settings', {
  workspaceId: text('workspace_id')
    .references(() => workspace.id)
    .primaryKey()
    .unique()
    .notNull(),

  enabled: boolean('enabled').default(true),

  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})
