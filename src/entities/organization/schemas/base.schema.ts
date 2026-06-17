import { invitation } from '#/app/server/models/organization/invitation.model.ts'
import { member } from '#/app/server/models/organization/member.model.ts'
import { organization } from '#/app/server/models/organization/organization.model.ts'
import { workspace } from '#/app/server/models/organization/workspace.model.ts'
import { createSelectSchema } from 'drizzle-zod'
import { z } from 'zod'

export const OrganizationSchema = createSelectSchema(organization, {
  id: z.uuidv7(),
  logo: z.url().nullable().optional(),
  metadata: z.any().nullable().optional(),
})
export const InvitationSchema = createSelectSchema(invitation, {
  id: z.uuidv7(),
})
export const MemberSchema = createSelectSchema(member, {
  id: z.uuidv7(),
  role: z.enum(['member', 'admin', 'owner']),
})
export const WorkspaceSchema = createSelectSchema(workspace, {
  id: z.uuidv7(),
  organizationId: z.uuidv7(),
})

export type Organization = z.output<typeof OrganizationSchema>
export type Invitation = z.output<typeof InvitationSchema>
export type Member = z.output<typeof MemberSchema>
export type Workspace = z.output<typeof WorkspaceSchema>
