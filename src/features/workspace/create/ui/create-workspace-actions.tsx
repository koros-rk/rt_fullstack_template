import { InitialCreateWorkspaceState } from '#/features/workspace/create/model/create-workspace.state.ts'
import { withForm } from '#/shared/form/model/form.model.tsx'
import { Button, Flex } from '@radix-ui/themes'

export const CreateWorkspaceActions = withForm({
  defaultValues: InitialCreateWorkspaceState,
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
              <Button
                style={{ width: '100%' }}
                loading={validating}
                disabled={disabled}
                type={'submit'}
              >
                Submit
              </Button>
            )
          }}
        </form.Subscribe>
      </Flex>
    )
  },
})
