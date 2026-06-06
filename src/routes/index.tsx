import { Providers } from '#/app/providers/providers.tsx'
import { Code, Flex, Heading, Text } from '@radix-ui/themes'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <Providers>
      <Flex direction={'column'}>
        <Heading size={'1'}>Welcome to TanStack Start</Heading>
        <Text size={'2'}>
          Edit <Code>src/routes/index.tsx</Code> to get started.
        </Text>
      </Flex>
    </Providers>
  )
}
