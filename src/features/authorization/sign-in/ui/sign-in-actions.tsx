import { InitialSignInState } from '#/features/authorization/sign-in/model/sign-in.state.ts'
import { withForm } from '#/shared/form/model/form.model.tsx'
import { Button, Flex } from '@radix-ui/themes'

export const SignInActions = withForm({
  defaultValues: InitialSignInState,
  render: function LoginActions({ form }) {
    return (
      <Flex justify={'end'} gap={'4'}>
        <form.Subscribe selector={(state) => state}>
          {(state) => {
            const { isValidating, isFormValidating, isFieldsValidating } = state
            const { isSubmitting, isPristine, isValid, isDefaultValue } = state

            const validating =
              isValidating || isFormValidating || isFieldsValidating

            const disabled =
              isSubmitting ||
              isPristine ||
              !isValid ||
              validating ||
              isDefaultValue

            return (
              <Button loading={validating} disabled={disabled}>
                Sign In
              </Button>
            )
          }}
        </form.Subscribe>
      </Flex>
    )
  },
})
