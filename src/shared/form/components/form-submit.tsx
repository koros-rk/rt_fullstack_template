import type { ButtonProps } from '@radix-ui/themes'
import { Button } from '@radix-ui/themes'
import { useFormContext } from '../model/form.model'

interface Props extends ButtonProps {
  alwaysActive?: boolean
}

export function FormSubmit({ children, alwaysActive, ...props }: Props) {
  const form = useFormContext()
  return (
    <form.Subscribe>
      {({
        isValid,
        isPristine,
        isSubmitting,
        isValidating,
        isFormValidating,
        isFieldsValidating,
        isDefaultValue,
      }) => {
        const validating =
          isValidating || isFormValidating || isFieldsValidating

        const disabled =
          isSubmitting || isPristine || !isValid || validating || isDefaultValue

        return (
          <Button
            {...props}
            type={'submit'}
            disabled={!alwaysActive && disabled}
          >
            {children}
          </Button>
        )
      }}
    </form.Subscribe>
  )
}
