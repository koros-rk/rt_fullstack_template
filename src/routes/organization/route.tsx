import { isAuthorized } from '#/entities/authorization/client/guards/isAuthorized.ts'
import { Header } from '#/widgets/general/header/ui/header.tsx'
import { Container, Flex } from '@radix-ui/themes'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/organization')({
  component: RouteComponent,
  beforeLoad: isAuthorized,
})

function RouteComponent() {
  return (
    <Flex height={'100vh'} direction={'column'}>
      <Header />
      <Container height={'100%'}>
        <Outlet />
      </Container>
    </Flex>
  )
}
