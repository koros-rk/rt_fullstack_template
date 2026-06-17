import { ApiError } from '#/shared/lib/api-error/api-error.ts'

export class WorkspaceAlreadyExistsError extends ApiError {
  constructor() {
    super('already_exists', {})
  }
}
export class WorkspaceNotFoundError extends ApiError {
  constructor() {
    super('not_found', {})
  }
}
