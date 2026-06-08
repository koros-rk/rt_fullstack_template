import { Flex, Text } from '@radix-ui/themes'
import type { Responsive } from '@radix-ui/themes/props'
import type { FC, ReactNode } from 'react'
import { useFieldContext } from '../model/form.model'

interface Props {
  size?: Responsive<'1' | '2' | '3'>
  label?: string
  required?: boolean
  action?: ReactNode
  appendix?: ReactNode
  name?: string
}

export const FieldLabel: FC<Props> = ({
  label,
  action,
  appendix,
  required,
  size,
}) => {
  const field = useFieldContext<string | number>()
  const { isValid, isPristine } = field.state.meta

  const name = field.name
  const color = !isPristine && !isValid ? 'red' : undefined

  if (!label && !action) return null

  return (
    <Flex asChild justify={'between'} align={'center'}>
      <label htmlFor={name}>
        <Text color={color} size={size} weight={'medium'}>
          {label}
          {required && <Text color={'red'}> *</Text>}
          {appendix}
        </Text>
        {action}
      </label>
    </Flex>
  )
}
