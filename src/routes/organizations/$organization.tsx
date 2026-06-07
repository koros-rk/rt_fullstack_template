import { Container } from '@radix-ui/themes'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/organizations/$organization')({
  component: RouteComponent,
})

function RouteComponent() {
  const { organization } = Route.useParams()

  return (
    <Container>
      <div>Hello "{organization}"!</div>
      <Outlet />
    </Container>
  )
}
