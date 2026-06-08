import { WorkspaceSchema } from '#/entities/organization/schemas/base.schema.ts'
import type { z } from 'zod'

export const CreateWorkspaceSchema = WorkspaceSchema.pick({
  organizationId: true,
  name: true,
})

export type CreateWorkspaceSchemaType = z.infer<typeof CreateWorkspaceSchema>
