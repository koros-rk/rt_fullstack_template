import { account } from '#/app/server/models/authorization/account.model.ts'
import { session } from '#/app/server/models/authorization/session.model.ts'
import { user } from '#/app/server/models/authorization/user.model.ts'
import { verification } from '#/app/server/models/authorization/verification.model.ts'
import { workspace_comment } from '#/app/server/models/colaboration/workspace-comment.model.ts'
import { feature_settings } from '#/app/server/models/configuration/feature-settings.model.ts'
import { organization_settings } from '#/app/server/models/configuration/organization-settings.model.ts'
import { user_settings } from '#/app/server/models/configuration/user-settings.model.ts'
import { workspace_settings } from '#/app/server/models/configuration/workspace-settings.model.ts'
import { invitation } from '#/app/server/models/organization/invitation.model.ts'
import { member } from '#/app/server/models/organization/member.model.ts'
import { organization } from '#/app/server/models/organization/organization.model.ts'
import { workspace } from '#/app/server/models/organization/workspace.model.ts'
import { file } from '#/app/server/models/storage/file.model.ts'
import { config } from 'dotenv'
import { drizzle } from 'drizzle-orm/node-postgres'

config({ path: ['.env.local', '.env'] })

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
