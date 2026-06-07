import { InvitationSchema } from '#/entities/organization/schemas/base.schema.ts'

export const GetInvitationSchema = InvitationSchema.omit({
  email: true,
  organizationId: true,
  role: true,
  status: true,
  expiresAt: true,
  createdAt: true,
  inviterId: true,
}).extend({
  id: InvitationSchema.shape.id,
})
