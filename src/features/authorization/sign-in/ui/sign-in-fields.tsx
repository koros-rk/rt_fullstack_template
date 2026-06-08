import { InitialSignInState } from '#/features/authorization/sign-in/model/sign-in.state.ts'
import { withForm } from '#/shared/form/model/form.model.tsx'
import { Flex } from '@radix-ui/themes'

export const SignInFields = withForm({
  defaultValues: InitialSignInState,
  render: function LoginFields({ form }) {
    return (
      <Flex direction={'column'} gap={'5'}>
        <form.AppField name={'email'}>
          {(field) => <field.TextField placeholder={'Email'} type={'email'} />}
        </form.AppField>
        <form.AppField name={'password'}>
          {(field) => <field.PasswordField placeholder={'Password'} />}
        </form.AppField>
      </Flex>
    )
  },
})
