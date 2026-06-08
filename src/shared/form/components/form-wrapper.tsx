import type { AnyFormApi } from '@tanstack/react-form'
import type { ComponentType, PropsWithChildren } from 'react'

export interface FormWrapperProps extends PropsWithChildren {
  form: AnyFormApi & { AppForm: ComponentType<PropsWithChildren> }
  onReset?: () => void
}

export function FormWrapper({ children, form, onReset }: FormWrapperProps) {
  return (
    <form
      onReset={(e) => {
        e.preventDefault()
        if (onReset) {
          onReset()
        } else {
          form.reset()
        }
      }}
      onSubmit={(e) => {
        e.preventDefault()
        void form.handleSubmit()
      }}
    >
      {children}
    </form>
  )
}
