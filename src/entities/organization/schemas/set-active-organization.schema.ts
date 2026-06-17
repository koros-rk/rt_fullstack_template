import { OrganizationSchema } from '#/entities/organization/schemas/base.schema.ts'
import type { z } from 'zod'

export const SetActiveOrganizationSchema = OrganizationSchema.omit({
  id: true,
  name: true,
  logo: true,
  slug: true,
  createdAt: true,
  metadata: true,
})
  .extend({
    organizationId: OrganizationSchema.shape.id.nullable().optional(),
    organizationSlug: OrganizationSchema.shape.slug.optional(),
  })
  .refine((data) => Boolean(data.organizationId || data.organizationSlug), {
    message: 'invalid_args',
  })

export type SetActiveOrganization = z.output<typeof SetActiveOrganizationSchema>
