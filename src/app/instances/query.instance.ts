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

export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: { networkMode: 'online' },
  },
})

// TypeScript only:
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/consistent-type-imports
    __TANSTACK_QUERY_CLIENT__: import('@tanstack/query-core').QueryClient
  }
}

window.__TANSTACK_QUERY_CLIENT__ = queryClient
