import { isGuest } from '#/entities/authorization/guards/isGuest.ts'
import { Container } from '@radix-ui/themes'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/auth')({
  component: RouteComponent,
  beforeLoad: isGuest,
})

function RouteComponent() {
  return (
    <Container>
      <div>Hello "/auth/page"!</div>
      <Outlet />
    </Container>
  )
}
