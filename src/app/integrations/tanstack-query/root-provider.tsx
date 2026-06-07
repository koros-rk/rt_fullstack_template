import { getQueryClient } from '#/app/clients/query-client.ts'

export function getContext() {
  const queryClient = getQueryClient()
  return { queryClient }
}
export default function TanstackQueryProvider() {}
