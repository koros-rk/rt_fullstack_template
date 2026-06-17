import { OrganizationSchema } from '#/entities/organization/schemas/base.schema.ts'

export const DeleteOrganizationSchema = OrganizationSchema.omit({
  id: true,
  name: true,
  slug: true,
  logo: true,
  createdAt: true,
  metadata: true,
}).extend({
  organizationId: OrganizationSchema.shape.id,
})
