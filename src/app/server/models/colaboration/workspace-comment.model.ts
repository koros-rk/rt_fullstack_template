import { workspace } from '#/app/server/models/organization/workspace.model.ts'
import type { AnyPgColumn } from 'drizzle-orm/pg-core'
import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { v7 } from 'uuid'

export const workspace_comment = pgTable('workspace_comment', {
  id: uuid()
    .$defaultFn(() => v7())
    .primaryKey()
    .notNull(),
  referenceId: uuid().references((): AnyPgColumn => workspace_comment.id),

  workspaceId: uuid('workspace_id')
    .notNull()
    .references(() => workspace.id),

  text: text('text').notNull(),

  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
})
