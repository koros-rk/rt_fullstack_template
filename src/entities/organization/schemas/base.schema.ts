import { organization } from '#/server/models/organization/organization.model.ts'
import { workspace } from '#/server/models/organization/workspace.model.ts'
import { createSelectSchema } from 'drizzle-zod'
import { z } from 'zod'

export const OrganizationSchema = createSelectSchema(organization, {
  id: z.uuidv7(),
})
export const WorkspaceSchema = createSelectSchema(workspace, {
  id: z.uuidv7(),
})

export type Organization = z.output<typeof OrganizationSchema>
export type Workspace = z.output<typeof WorkspaceSchema>
