import type { CreateWorkspaceSchemaType } from '#/entities/workspace/schemas/create-workspace.schema.ts'

export const InitialCreateWorkspaceState: CreateWorkspaceSchemaType = {
  organizationId: '',
  name: '',
}

export const getCreateWorkspaceState = (organizationId: string) => {
  return { ...InitialCreateWorkspaceState, organizationId }
}
