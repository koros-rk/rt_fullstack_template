import { useSignIn } from '#/entities/authorization/client/mutations/useSignIn.ts'
import { SignInSchema } from '#/entities/authorization/schemas/sign-in.schema.ts'
import { getSignInState } from '#/features/authorization/sign-in/model/sign-in.state.ts'
import type { FormWrapperProps } from '#/shared/form/components/form-wrapper.tsx'
import { useAppForm } from '#/shared/form/model/form.model.tsx'
import type { FC } from 'react'
import { useMemo } from 'react'

export const useLoginForm = () => {
  const { mutateAsync } = useSignIn()

  const form = useAppForm({
    formId: 'sign-in',
    defaultValues: getSignInState(),
    validators: { onChange: SignInSchema },
    onSubmit: async ({ value }) => {
      await mutateAsync(value)
    },
  })

  const Wrapper = useMemo<FC<Omit<FormWrapperProps, 'form'>>>(() => {
    return ({ children, ...props }) => (
      <form.Wrapper {...props} form={form}>
        {children}
      </form.Wrapper>
    )
  }, [form])

  return { form, Wrapper }
}
