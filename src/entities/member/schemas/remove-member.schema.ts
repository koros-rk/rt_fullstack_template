import { MemberSchema } from '#/entities/organization/schemas/base.schema.ts'
import { z } from 'zod'

export const RemoveMemberSchema = MemberSchema.omit({
  id: true,
  organizationId: true,
  userId: true,
  role: true,
  createdAt: true,
}).extend({
  memberIdOrEmail: z.string().min(1),
  organizationId: MemberSchema.shape.organizationId.optional(),
})
