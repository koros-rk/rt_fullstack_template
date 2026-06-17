import { ApiError } from '#/shared/lib/api-error/api-error.ts'

export function withHandler<TContext extends { data?: unknown }, TResult>(
  callback: (context: TContext) => Promise<TResult> | TResult,
) {
  return async (context: TContext): Promise<TResult> => {
    try {
      return await callback(context)
    } catch (error) {
      if (error instanceof ApiError) {
        throw error
      }

      throw new ApiError('internal_error', context.data, error)
    }
  }
}
