import '@radix-ui/themes/styles.css'

import { Providers } from '#/app/clients/providers.tsx'
import { getLocale } from '#/app/integrations/paraglide/runtime'
import type { QueryClient } from '@tanstack/react-query'
import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import type { PropsWithChildren } from 'react'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async () => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', getLocale())
    }
  },

  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { title: 'RT Fullstack Template' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
    ],
    links: [],
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => <div>404 - Page not found</div>,
})

function RootDocument({ children }: PropsWithChildren) {
  return (
    <html lang={getLocale()}>
      <head>
        <HeadContent />
      </head>
      <body style={{ margin: 0 }}>
        <Providers>{children}</Providers>
        <Scripts />
      </body>
    </html>
  )
}
