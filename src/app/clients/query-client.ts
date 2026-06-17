import { QueryClient } from '@tanstack/react-query'
import type { z } from 'zod'

declare module '@tanstack/react-query' {
  interface Register {
    defaultError: {
      message: string
      status?: number
      issues?: z.core.$ZodIssue[]
    }
  }
}

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: (failureCount, error) => {
          if (error.message === 'forbidden') return false
          return failureCount < 3
        },
      },
    },
  })
}

let browserQueryClient: QueryClient | undefined

export function getQueryClient() {
  if (typeof window === 'undefined') {
    return makeQueryClient()
  }

  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient()
    window.__TANSTACK_QUERY_CLIENT__ = browserQueryClient
  }

  return browserQueryClient
}

// TypeScript only:
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/consistent-type-imports
    __TANSTACK_QUERY_CLIENT__: import('@tanstack/query-core').QueryClient
  }
}
