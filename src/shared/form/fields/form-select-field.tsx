import { Flex, Select } from '@radix-ui/themes'
import type { FC, ReactNode } from 'react'
import { useFieldContext } from '../model/form.model'
import { FieldLabel } from '../parts/field-label.tsx'

type Props = Select.RootProps & {
  label?: string
  action?: ReactNode
  icon?: ReactNode
  items: { label: string; value: string; icon?: ReactNode }[]
}

export const FormSelectField: FC<Props> = ({ items = [], icon, ...props }) => {
  const { disabled, label, ...rProps } = props

  const field = useFieldContext<string>()

  const value = field.state.value
  const { isValid, isPristine } = field.state.meta
  const { handleChange, handleBlur } = field

  const color = !isPristine && !isValid ? 'red' : undefined
  const onChange = (value: string) => {
    handleChange(value)
  }

  const selectedItem = items.find((item) => item.value === value)

  return (
    <Flex flexGrow={'1'} gap={'1'} direction={'column'}>
      <FieldLabel {...props} />

      <Flex position={'relative'} align={'center'} flexGrow={'1'} gap={'2'}>
        <Select.Root
          value={value}
          autoComplete={field.name}
          name={field.name}
          disabled={disabled}
          onValueChange={onChange}
          {...rProps}
        >
          <Select.Trigger
            style={{ flexGrow: '1' }}
            color={color}
            onBlur={handleBlur}
          >
            <Flex as="span" align="center" gap="2">
              {icon}
              {selectedItem?.icon}
              {selectedItem?.label || ''}
            </Flex>
          </Select.Trigger>

          <Select.Content position={'popper'}>
            {items.map(({ label, value, icon }) => (
              <Select.Item key={value} value={value}>
                <Flex align="center" gap="2">
                  {icon}
                  {label}
                </Flex>
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Root>
      </Flex>
    </Flex>
  )
}
