import { isAuthorized } from '#/entities/authorization/guards/isAuthorized.ts'
import { Container } from '@radix-ui/themes'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/organizations')({
  component: RouteComponent,
  beforeLoad: isAuthorized,
})

function RouteComponent() {
  return (
    <Container>
      <Outlet />
    </Container>
  )
}
