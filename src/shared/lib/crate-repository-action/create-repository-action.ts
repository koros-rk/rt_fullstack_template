import { db } from '#/app/server/db'
import type {
  RepositoryAction,
  Transaction,
} from '#/shared/lib/crate-repository-action/repository-action.type.ts'
import '@tanstack/react-start/server-only'

export const createRepositoryAction = <TPayload, TResponse>(
  callback: RepositoryAction<TPayload, TResponse>,
) => {
  return async (payload: TPayload, t?: Transaction) => {
    if (t) return await callback(payload, t)

    return db.transaction(async (tx) => {
      return await callback(payload, tx)
    })
  }
}
