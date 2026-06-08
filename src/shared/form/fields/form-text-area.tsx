import type { TextAreaProps } from '@radix-ui/themes'
import { Flex, TextArea } from '@radix-ui/themes'
import type { ChangeEvent, FC, ReactNode } from 'react'
import { useFieldContext } from '../model/form.model'
import { FieldError } from '../parts/field-error.tsx'
import { FieldLabel } from '../parts/field-label.tsx'

type Props = TextAreaProps & {
  label?: string
  action?: ReactNode
  start?: ReactNode
  end?: ReactNode
}

export const FormTextArea: FC<Props> = (props) => {
  const { disabled, label, action, start, end, ...rest } = props

  const field = useFieldContext<string>()

  const value = field.state.value
  const { isValid, isPristine } = field.state.meta
  const { handleChange, handleBlur } = field

  const color = !isPristine && !isValid ? 'red' : undefined
  const onChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    handleChange(event.target.value)
  }

  return (
    <Flex gap={'1'} direction={'column'}>
      <FieldLabel {...props} />

      <Flex align={'center'} width={'100%'} gap={'2'}>
        <TextArea
          value={value}
          onChange={onChange}
          onBlur={handleBlur}
          style={{ width: '100%' }}
          color={color}
          {...rest}
          disabled={disabled}
        />

        <FieldError />
      </Flex>
    </Flex>
  )
}
