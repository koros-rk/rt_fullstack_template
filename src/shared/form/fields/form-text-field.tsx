import { Flex, Spinner, TextField } from '@radix-ui/themes'
import type { ChangeEvent, FC, ReactNode } from 'react'
import { useFieldContext } from '../model/form.model'
import { FieldError } from '../parts/field-error.tsx'
import { FieldLabel } from '../parts/field-label.tsx'

export type FormTextFieldProps = TextField.RootProps & {
  label?: string
  action?: ReactNode
  start?: ReactNode
  end?: ReactNode
  formatter?: (value: string, p: string | number) => string
}

export const FormTextField: FC<FormTextFieldProps> = (props) => {
  const { disabled, label, action, start, end, type, formatter, ...rest } =
    props

  const field = useFieldContext<string>()

  const value = field.state.value
  const { isValid, isValidating, isPristine } = field.state.meta
  const { handleChange, handleBlur } = field

  const color = !isPristine && !isValid ? 'red' : undefined
  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const inputted = event.target.value
    const formatted = formatter?.(inputted, value) ?? inputted
    handleChange(formatted)
  }

  return (
    <Flex gap={'1'} direction={'column'}>
      <FieldLabel {...props} />

      <Flex position={'relative'} align={'center'} flexGrow={'1'} gap={'2'}>
        <TextField.Root
          style={{ flexGrow: '1' }}
          autoComplete={field.name}
          name={field.name}
          id={field.name}
          color={color}
          type={type}
          value={value}
          {...rest}
          onBlur={handleBlur}
          onChange={onChange}
          disabled={disabled}
        >
          <TextField.Slot>{start}</TextField.Slot>
          <TextField.Slot>
            {isValidating && <Spinner />}
            {end}
          </TextField.Slot>
        </TextField.Root>
        <FieldError />
      </Flex>
    </Flex>
  )
}
