import {
  InvitationSchema,
  OrganizationSchema,
} from '#/entities/organization/schemas/base.schema.ts'
import { z } from 'zod'

const OrganizationRoleSchema = z.union([
  z.enum(['member', 'admin', 'owner']),
  z.array(z.enum(['member', 'admin', 'owner'])).min(1),
])

export const InviteMemberSchema = InvitationSchema.omit({
  id: true,
  inviterId: true,
  status: true,
  expiresAt: true,
  createdAt: true,
  role: true,
}).extend({
  email: InvitationSchema.shape.email,
  role: OrganizationRoleSchema,
  organizationId: OrganizationSchema.shape.id.optional(),
  resend: z.boolean().optional(),
  teamId: z.union([z.string(), z.array(z.string())]).optional(),
})
