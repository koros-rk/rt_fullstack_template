import { Flex, TextField } from '@radix-ui/themes'
import type { FC, ReactNode } from 'react'
import type { OnValueChange } from 'react-number-format'
import { NumericFormat } from 'react-number-format'
import type { NumericFormatProps } from 'react-number-format/types/types'
import { useFieldContext } from '../model/form.model'
import { FieldError } from '../parts/field-error.tsx'
import { FieldLabel } from '../parts/field-label.tsx'

type Props = TextField.RootProps & {
  label?: string
  action?: ReactNode
  start?: ReactNode
  end?: ReactNode
  formatProps?: NumericFormatProps
}

export const FormNumberField: FC<Props> = ({ type, formatProps, ...props }) => {
  const { disabled, label, action, start, end, ...rest } = props

  const field = useFieldContext<string | number>()

  const value = field.state.value
  const { isValid, isPristine } = field.state.meta
  const { handleChange, handleBlur } = field

  const color = !isPristine && !isValid ? 'red' : undefined

  const onChange: OnValueChange = ({ value, floatValue }) => {
    handleChange(floatValue ?? value)
  }

  return (
    <Flex flexGrow={'1'} gap={'1'} direction={'column'}>
      <FieldLabel {...props} />

      <Flex position={'relative'} align={'center'} flexGrow={'1'} gap={'2'}>
        <NumericFormat
          {...formatProps}
          value={value}
          style={{ width: '100%' }}
          color={color}
          size={rest.size}
          disabled={disabled}
          placeholder={rest.placeholder}
          customInput={TextField.Root}
          onValueChange={onChange}
          onBlur={handleBlur}
        />

        <FieldError />
      </Flex>
    </Flex>
  )
}
