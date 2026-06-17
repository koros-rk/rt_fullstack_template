import type { db } from '#/app/server/db'

export type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0]

export type RepositoryAction<TPayload, TResponse> = (
  payload: TPayload,
  accessor: Transaction,
) => Promise<TResponse>
