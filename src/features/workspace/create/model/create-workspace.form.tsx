import { useCreateWorkspace } from '#/entities/workspace/client/mutations/useCreateWorkspace.ts'
import { CreateWorkspaceSchema } from '#/entities/workspace/schemas/create-workspace.schema.ts'
import { getCreateWorkspaceState } from '#/features/workspace/create/model/create-workspace.state.ts'
import type { FormWrapperProps } from '#/shared/form/components/form-wrapper.tsx'
import { useAppForm } from '#/shared/form/model/form.model.tsx'
import type { FC } from 'react'
import { useMemo } from 'react'

export const useCrateWorkspaceForm = (
  organizationId: string,
  onSubmit?: () => void,
) => {
  const { mutateAsync } = useCreateWorkspace()

  const form = useAppForm({
    formId: 'create-workspace',
    defaultValues: getCreateWorkspaceState(organizationId),
    validators: { onChange: CreateWorkspaceSchema },
    onSubmit: async ({ value }) => {
      await mutateAsync({
        organizationId: value.organizationId,
        name: value.name,
      })
      onSubmit?.()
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
