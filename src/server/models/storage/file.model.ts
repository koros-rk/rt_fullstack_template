import { user } from '#/server/models/authorization/user.model.ts'
import { workspace } from '#/server/models/organization/workspace.model.ts'
import { decimal, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { v7 } from 'uuid'

export const file = pgTable('file', {
  id: uuid()
    .$defaultFn(() => v7())
    .primaryKey()
    .notNull(),

  uploadedBy: text('uploaded_by')
    .notNull()
    .references(() => user.id),
  workspaceId: text('workspace_id')
    .notNull()
    .references(() => workspace.id),

  name: text('name').notNull(),
  mimeType: text('mime_type').notNull(),
  size: decimal('size').notNull(),
  storageKey: text('storage_key').notNull(),

  createdAt: timestamp('created_at').defaultNow().notNull(),
})
