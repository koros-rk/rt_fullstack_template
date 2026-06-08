import { WorkspaceSchema } from '#/entities/organization/schemas/base.schema.ts'
import type { z } from 'zod'

export const DeleteWorkspaceSchema = WorkspaceSchema.pick({
  id: true,
})

export type DeleteWorkspaceSchemaType = z.infer<typeof DeleteWorkspaceSchema>
