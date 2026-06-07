import { MemberSchema } from '#/entities/organization/schemas/base.schema.ts'
import { z } from 'zod'

export const ListMembersSchema = MemberSchema.omit({
  id: true,
  organizationId: true,
  userId: true,
  role: true,
  createdAt: true,
}).extend({
  organizationId: MemberSchema.shape.organizationId.optional(),
  organizationSlug: z.string().optional(),
  limit: z.union([z.string(), z.number()]).optional(),
  offset: z.union([z.string(), z.number()]).optional(),
  sortBy: z.string().default('createdAt'),
  sortDirection: z.enum(['asc', 'desc']).default('desc'),
  filterField: z.string().optional(),
  filterOperator: z
    .enum([
      'eq',
      'ne',
      'lt',
      'lte',
      'gt',
      'gte',
      'in',
      'not_in',
      'contains',
      'starts_with',
      'ends_with',
    ])
    .optional(),
  filterValue: z
    .union([
      z.string(),
      z.number(),
      z.boolean(),
      z.array(z.string()),
      z.array(z.number()),
    ])
    .optional(),
})

export type ListMembers = z.infer<typeof ListMembersSchema>
