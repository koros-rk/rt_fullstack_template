import { useSignIn } from '#/entities/authorization/mutations/useSignIn.ts'
import { Button, Flex } from '@radix-ui/themes'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/sign-in')({
  component: RouteComponent,
})

function RouteComponent() {
  const SignIn = useSignIn()

  const trySignIn = () => {
    SignIn.mutate({
      data: { email: 'admin@admin.com', password: 's=RZGBdN8gpk' },
    })
  }

  return (
    <Flex>
      <Button onClick={trySignIn}>Try Sign In</Button>
    </Flex>
  )
}
