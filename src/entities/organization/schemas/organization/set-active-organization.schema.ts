import { OrganizationSchema } from '#/entities/organization/schemas/base.schema.ts'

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
  .refine(
    (data) =>
      data.organizationId !== undefined || data.organizationSlug !== undefined,
    {
      message:
        'Provide either organizationId or organizationSlug to set the active organization.',
    },
  )
