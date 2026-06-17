import { user } from '#/app/server/models/authorization/user.model.ts'
import { organization } from '#/app/server/models/organization/organization.model.ts'
import { index, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import { v7 } from 'uuid'

export const member = pgTable(
  'member',
  {
    id: uuid('id')
      .$defaultFn(() => v7())
      .primaryKey()
      .defaultRandom(),
    organizationId: uuid('organization_id')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    role: text('role').default('member').notNull(),
    createdAt: timestamp('created_at').notNull(),
  },
  (table) => [
    index('member_organizationId_idx').on(table.organizationId),
    index('member_userId_idx').on(table.userId),
  ],
)
