import { WorkspaceSchema } from '#/entities/organization/schemas/base.schema.ts'
import type { z } from 'zod'

export const UpdateWorkspaceSchema = WorkspaceSchema.pick({
  id: true,
  name: true,
})

export type UpdateWorkspaceSchemaType = z.infer<typeof UpdateWorkspaceSchema>
