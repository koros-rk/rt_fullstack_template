import { queryClient } from '#/app/instances/query.instance.ts'
import { RADIX_THEME } from '#/shared/settings/radix-theme.ts'
import { Theme } from '@radix-ui/themes'
import { QueryClientProvider } from '@tanstack/react-query'
import type { FC, PropsWithChildren } from 'react'

export const Providers: FC<PropsWithChildren> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <Theme {...RADIX_THEME}>{children}</Theme>
    </QueryClientProvider>
  )
}
