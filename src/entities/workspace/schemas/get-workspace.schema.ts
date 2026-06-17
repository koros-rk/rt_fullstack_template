import { WorkspaceSchema } from '#/entities/organization/schemas/base.schema.ts'
import { z } from 'zod'

export const GetWorkspaceSchema = z.discriminatedUnion('by', [
  z.object({ by: z.literal('id'), id: WorkspaceSchema.shape.id }),
  z.object({ by: z.literal('slug'), slug: WorkspaceSchema.shape.slug }),
])

export type GetWorkspaceSchemaType = z.infer<typeof GetWorkspaceSchema>
