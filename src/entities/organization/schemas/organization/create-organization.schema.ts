import { OrganizationSchema } from '#/entities/organization/schemas/base.schema.ts'
import { z } from 'zod'

export const CreateOrganizationSchema = OrganizationSchema.omit({
  id: true,
  createdAt: true,
}).extend({
  name: z.string().min(3).max(255),
  slug: z.string().min(1).max(255),
  logo: z.string().nullable().optional(),
  metadata: z.record(z.string(), z.any()).optional().default({}),
  userId: z.uuidv7().optional(),
  keepCurrentActiveOrganization: z.boolean().optional().default(true),
})
