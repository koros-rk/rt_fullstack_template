import { account } from '#/app/server/models/authorization/account.model.ts'
import { session } from '#/app/server/models/authorization/session.model.ts'
import { user } from '#/app/server/models/authorization/user.model.ts'
import { invitation } from '#/app/server/models/organization/invitation.model.ts'
import { member } from '#/app/server/models/organization/member.model.ts'
import { relations } from 'drizzle-orm'

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
  members: many(member),
  invitations: many(invitation),
}))

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}))

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}))
