import { EyeClosedIcon, EyeOpenIcon } from '@radix-ui/react-icons'
import { Flex, IconButton, TextField } from '@radix-ui/themes'
import type { FC, ReactNode } from 'react'
import { useState } from 'react'
import { useFieldContext } from '../model/form.model'
import { FieldError } from '../parts/field-error.tsx'
import { FieldLabel } from '../parts/field-label.tsx'
import { PasswordTooltip } from '../parts/password-tooltip.tsx'

type Props = Omit<TextField.RootProps, 'type'> & {
  label?: string
  action?: ReactNode
  start?: ReactNode
  showHint?: boolean
}

export const FormPasswordField: FC<Props> = (props) => {
  const { label, action, start, showHint = true, ...rest } = props

  const field = useFieldContext<string>()

  const value = field.state.value
  const { isValid, isPristine } = field.state.meta
  const { isSubmitting } = field.form.state
  const { handleChange, handleBlur } = field

  const [show, setShow] = useState(false)
  const color = !isPristine && !isValid ? 'red' : undefined

  return (
    <Flex gap={'1'} flexGrow={'1'} direction={'column'}>
      <FieldLabel {...props} appendix={showHint && <PasswordTooltip />} />

      <Flex align={'center'} position={'relative'} flexGrow={'1'} gap={'2'}>
        <TextField.Root
          type={show && !isSubmitting ? 'text' : 'password'}
          style={{ flexGrow: '1' }}
          autoComplete={field.name}
          name={field.name}
          id={field.name}
          color={color}
          value={value}
          onChange={(event) => {
            handleChange(event.target.value)
          }}
          onBlur={handleBlur}
          {...rest}
        >
          <TextField.Slot />
          <TextField.Slot
            onClick={(event) => {
              setShow((prev) => !prev)
              event.stopPropagation()
            }}
          >
            <IconButton
              size={'1'}
              variant={'ghost'}
              onClick={(event) => {
                event.preventDefault()
                event.stopPropagation()
                setShow((p) => !p)
              }}
            >
              {show && !isSubmitting && <EyeOpenIcon />}
              {!(show && !isSubmitting) && <EyeClosedIcon />}
            </IconButton>
          </TextField.Slot>
        </TextField.Root>
        <FieldError />
      </Flex>
    </Flex>
  )
}
