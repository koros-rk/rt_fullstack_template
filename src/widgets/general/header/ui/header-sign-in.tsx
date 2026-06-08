import { SignIn } from '#/features/authorization/sign-in/ui/sign-in.tsx'
import { Box, Button, Dialog } from '@radix-ui/themes'

export const HeaderSignIn = () => {
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <Button>Sign In</Button>
      </Dialog.Trigger>
      <Dialog.Content size={'1'} width={'380px'}>
        <Dialog.Title>Sign In</Dialog.Title>
        <Box mt={'4'}>
          <SignIn />
        </Box>
      </Dialog.Content>
    </Dialog.Root>
  )
}
