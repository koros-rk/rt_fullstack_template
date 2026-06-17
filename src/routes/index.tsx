import { isGuest } from '#/entities/authorization/client/guards/isGuest.ts'
import { Header } from '#/widgets/general/header/ui/header.tsx'
import { Container, Flex, Text } from '@radix-ui/themes'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
  beforeLoad: isGuest,
})

function Home() {
  return (
    <Flex height={'100vh'} direction={'column'}>
      <Header />
      <Container height={'100%'}>
        <Flex height={'100%'}>
          <Text m={'auto'}>Landing Page</Text>
        </Flex>
      </Container>
    </Flex>
  )
}
