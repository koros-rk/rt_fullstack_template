import { OrganizationSchema } from '#/entities/organization/schemas/base.schema.ts'
import { z } from 'zod'

export const GetOrganizationSchema = z
  .discriminatedUnion('by', [
    z.object({
      by: z.literal('id'),
      organizationId: OrganizationSchema.shape.id,
    }),
    z.object({
      by: z.literal('slug'),
      organizationSlug: OrganizationSchema.shape.slug,
    }),
  ])
  .optional()

export type GetOrganization = z.infer<typeof GetOrganizationSchema>
