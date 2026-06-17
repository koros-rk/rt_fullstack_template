import { db } from '#/app/server/db'
import type { Transaction } from '#/shared/lib/crate-repository-action/repository-action.type.ts'
import '@tanstack/react-start/server-only'

export const createServiceAction = <TPayload, TResponse>(
  callback: (payload: TPayload, tx: Transaction) => Promise<TResponse>,
) => {
  return (payload: TPayload) => {
    return db.transaction(async (tx) => {
      return await callback(payload, tx)
    })
  }
}
