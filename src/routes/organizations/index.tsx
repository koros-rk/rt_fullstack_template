import { useSignOut } from '#/entities/authorization/mutations/useSignOut.ts'
import { Button, Container } from '@radix-ui/themes'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/organizations/')({
  component: RouteComponent,
})

function RouteComponent() {
  const SignOut = useSignOut()

  const trySignOut = () => {
    SignOut.mutate({})
  }

  return (
    <Container>
      <div>Hello "organizations"!</div>
      <Outlet />
      <Button onClick={trySignOut}>Sign Out</Button>
    </Container>
  )
}
