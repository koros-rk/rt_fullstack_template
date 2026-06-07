import { account } from '#/server/models/authorization/account.model.ts'
import { session } from '#/server/models/authorization/session.model.ts'
import { user } from '#/server/models/authorization/user.model.ts'
import { verification } from '#/server/models/authorization/verification.model.ts'
import { workspace_comment } from '#/server/models/colaboration/workspace-comment.model.ts'
import { feature_settings } from '#/server/models/configuration/feature-settings.model.ts'
import { organization_settings } from '#/server/models/configuration/organization-settings.model.ts'
import { user_settings } from '#/server/models/configuration/user-settings.model.ts'
import { workspace_settings } from '#/server/models/configuration/workspace-settings.model.ts'
import { invitation } from '#/server/models/organization/invitation.model.ts'
import { member } from '#/server/models/organization/member.model.ts'
import { organization } from '#/server/models/organization/organization.model.ts'
import { workspace } from '#/server/models/organization/workspace.model.ts'
import { file } from '#/server/models/storage/file.model.ts'
import { drizzle } from 'drizzle-orm/node-postgres'

export const db = drizzle({
  connection: process.env.DATABASE_URL!,
  casing: 'snake_case',
  schema: {
    account,
    invitation,
    member,
    organization,
    session,
    user,
    verification,
    workspace,
    workspace_comment,
    feature_settings,
    organization_settings,
    user_settings,
    workspace_settings,
    file,
  },
})
