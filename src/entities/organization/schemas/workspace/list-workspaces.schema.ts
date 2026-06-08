import { WorkspaceSchema } from '#/entities/organization/schemas/base.schema.ts'
import type { z } from 'zod'

export const ListWorkspacesSchema = WorkspaceSchema.pick({
  organizationId: true,
})

export type ListWorkspacesSchemaType = z.infer<typeof ListWorkspacesSchema>
