import { InvitationSchema } from '#/entities/organization/schemas/base.schema.ts'

export const ListInvitationsSchema = InvitationSchema.omit({
  id: true,
  email: true,
  role: true,
  status: true,
  expiresAt: true,
  createdAt: true,
  inviterId: true,
}).extend({
  organizationId: InvitationSchema.shape.organizationId.optional(),
})
