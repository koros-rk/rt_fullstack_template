import { Button, Flex } from '@radix-ui/themes'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/sign-up')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Flex>
      <Button>Sign Up</Button>
    </Flex>
  )
}
