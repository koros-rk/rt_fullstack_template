import '@radix-ui/themes/styles.css'

import { Providers } from '#/app/clients/providers.tsx'
import { getLocale } from '#/app/paraglide/runtime'
import { getAppearanceCookie } from '#/shared/stores/theme-mode/appearance.actions.ts'
import { AppearanceProvider } from '#/shared/stores/theme-mode/appearance.provider.ts'
import { HomeIcon } from '@radix-ui/react-icons'
import { Button, Container, Flex, Heading } from '@radix-ui/themes'
import type { QueryClient } from '@tanstack/react-query'
import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import JsonView from '@uiw/react-json-view'
import { basicTheme } from '@uiw/react-json-view/basic'
import type { CSSProperties, PropsWithChildren } from 'react'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async () => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', getLocale())
    }
  },
  loader: async () => {
    return {
      appearance: await getAppearanceCookie(),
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
  errorComponent: ({ error }) => {
    const navigate = Route.useNavigate()
    return (
      <Container>
        <Flex pt={'9'} gap={'4'} direction={'column'}>
          <Flex justify={'between'}>
            <Heading>Ups.. Something gone wrong</Heading>
            <Button onClick={() => navigate({ to: '/' })}>
              <HomeIcon /> Home
            </Button>
          </Flex>
          <JsonView value={error} style={basicTheme as CSSProperties} />
        </Flex>
      </Container>
    )
  },
})

function RootDocument({ children }: PropsWithChildren) {
  const { appearance } = Route.useLoaderData()

  return (
    <html lang={getLocale()}>
      <head>
        <HeadContent />
      </head>
      <body style={{ margin: 0 }}>
        <AppearanceProvider appearance={appearance}>
          <Providers>{children}</Providers>
        </AppearanceProvider>
        <Scripts />
      </body>
    </html>
  )
}
