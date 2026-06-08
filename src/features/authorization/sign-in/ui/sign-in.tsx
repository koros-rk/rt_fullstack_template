import { SignInActions } from '#/features/authorization/sign-in/ui/sign-in-actions.tsx'
import { Flex } from '@radix-ui/themes'
import type { FC } from 'react'
import { useLoginForm } from '../model/sign-in.form.tsx'
import { SignInFields } from './sign-in-fields.tsx'

export const SignIn: FC = () => {
  const { form, Wrapper } = useLoginForm()

  return (
    <Wrapper>
      <Flex direction={'column'} gap={'4'}>
        <SignInFields form={form} />
        <SignInActions form={form} />
      </Flex>
    </Wrapper>
  )
}
