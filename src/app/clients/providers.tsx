import { NOTISTACK } from '#/shared/settings/notistack.ts'
import { RADIX_THEME } from '#/shared/settings/radix-theme.ts'
import { Theme } from '@radix-ui/themes'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { SnackbarProvider } from 'notistack'
import type { PropsWithChildren } from 'react'
import { Fragment } from 'react'

export function Providers({ children }: PropsWithChildren) {
  return (
    <Fragment>
      <Theme {...RADIX_THEME}>{children}</Theme>
      <TanStackDevtools
        config={{ position: 'bottom-right' }}
        plugins={[
          {
            name: 'TanStack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
      <SnackbarProvider {...NOTISTACK} />
    </Fragment>
  )
}
