import { OrganizationSchema } from '#/entities/organization/schemas/base.schema.ts'
import { z } from 'zod'

const UpdateOrganizationDataSchema = OrganizationSchema.omit({
  id: true,
  createdAt: true,
}).partial().extend({
  name: z.string().min(3).max(255).optional(),
  slug: z.string().min(1).max(255).optional(),
  logo: z.string().nullable().optional(),
  metadata: z.record(z.string(), z.any()).optional(),
})

export const UpdateOrganizationSchema = z.object({
  data: UpdateOrganizationDataSchema,
  organizationId: OrganizationSchema.shape.id.optional(),
})
