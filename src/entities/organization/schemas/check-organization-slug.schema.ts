import { OrganizationSchema } from '#/entities/organization/schemas/base.schema.ts'

export const CheckOrganizationSlugSchema = OrganizationSchema.omit({
  id: true,
  name: true,
  logo: true,
  createdAt: true,
  metadata: true,
}).extend({
  slug: OrganizationSchema.shape.slug,
})
