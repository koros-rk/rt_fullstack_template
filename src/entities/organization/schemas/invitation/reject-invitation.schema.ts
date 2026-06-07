import { InvitationSchema } from '#/entities/organization/schemas/base.schema.ts'

export const RejectInvitationSchema = InvitationSchema.omit({
  id: true,
  email: true,
  organizationId: true,
  role: true,
  status: true,
  expiresAt: true,
  createdAt: true,
  inviterId: true,
}).extend({
  invitationId: InvitationSchema.shape.id,
})
