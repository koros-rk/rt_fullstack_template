import { OrganizationSchema } from '#/entities/organization/schemas/base.schema.ts'
import { z } from 'zod'

export const CreateOrganizationSchema = OrganizationSchema.omit({
  id: true,
}).extend({
  name: z.string().min(3).max(255),
  metadata: z.record(z.string(), z.any()).optional().default({}),
  keepCurrentActiveOrganization: z.boolean().optional().default(true),
})
