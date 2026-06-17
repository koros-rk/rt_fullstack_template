import { MemberSchema } from '#/entities/organization/schemas/base.schema.ts'
import { z } from 'zod'

const OrganizationRoleSchema = z.union([
  z.enum(['member', 'admin', 'owner']),
  z.array(z.enum(['member', 'admin', 'owner'])).min(1),
])

export const AddMemberSchema = MemberSchema.omit({
  id: true,
  organizationId: true,
  userId: true,
  role: true,
  createdAt: true,
}).extend({
  userId: MemberSchema.shape.userId,
  role: OrganizationRoleSchema,
  organizationId: MemberSchema.shape.organizationId.optional(),
  teamId: z.string().optional(),
})
