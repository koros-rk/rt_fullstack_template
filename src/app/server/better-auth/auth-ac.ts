import { createAccessControl } from 'better-auth/plugins/access'
import {
  adminAc,
  defaultStatements,
  memberAc,
  ownerAc,
} from 'better-auth/plugins/organization/access'

export const statement = {
  ...defaultStatements,
  workspace: ['read', 'create', 'update', 'delete'],
  organization: ['read', 'create', 'update', 'delete'],
} as const

export const ac = createAccessControl(statement)

export const member = ac.newRole({
  ...memberAc.statements,
  workspace: ['read'],
  organization: ['read'],
})
export const admin = ac.newRole({
  ...adminAc.statements,
  workspace: ['read', 'create', 'update'],
  organization: ['read', 'update'],
})
export const owner = ac.newRole({
  ...ownerAc.statements,
  workspace: ['read', 'create', 'update', 'delete'],
  organization: ['read', 'create', 'update', 'delete'],
})
