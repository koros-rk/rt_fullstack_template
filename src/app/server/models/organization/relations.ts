import { user } from '#/app/server/models/authorization/user.model.ts'
import { invitation } from '#/app/server/models/organization/invitation.model.ts'
import { member } from '#/app/server/models/organization/member.model.ts'
import { organization } from '#/app/server/models/organization/organization.model.ts'
import { relations } from 'drizzle-orm'

export const organizationRelations = relations(organization, ({ many }) => ({
  members: many(member),
  invitations: many(invitation),
}))

export const memberRelations = relations(member, ({ one }) => ({
  organization: one(organization, {
    fields: [member.organizationId],
    references: [organization.id],
  }),
  user: one(user, {
    fields: [member.userId],
    references: [user.id],
  }),
}))

export const invitationRelations = relations(invitation, ({ one }) => ({
  organization: one(organization, {
    fields: [invitation.organizationId],
    references: [organization.id],
  }),
  user: one(user, {
    fields: [invitation.inviterId],
    references: [user.id],
  }),
}))
