import { Button, Dialog } from '@radix-ui/themes'

export const HeaderSignUp = () => {
  // const SignUp = useSignUp()

  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <Button variant={'soft'}>Sign Up</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Sign Up</Dialog.Title>
        <Dialog.Description>
          Enter your email below to create new account
        </Dialog.Description>
      </Dialog.Content>
    </Dialog.Root>
  )
}
