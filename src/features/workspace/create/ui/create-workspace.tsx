import { CreateWorkspaceActions } from '#/features/workspace/create/ui/create-workspace-actions.tsx'
import { Flex } from '@radix-ui/themes'
import type { FC } from 'react'
import { useCrateWorkspaceForm } from '../model/create-workspace.form.tsx'
import { CreateWorkspaceFields } from './create-workspace-fields.tsx'

interface CreateWorkspaceProps {
  organizationId: string
  onSubmit?: () => void
}

export const CreateWorkspace: FC<CreateWorkspaceProps> = ({
  organizationId,
  onSubmit,
}) => {
  const { form, Wrapper } = useCrateWorkspaceForm(organizationId, onSubmit)

  return (
    <Wrapper>
      <Flex direction={'column'} gap={'4'}>
        <CreateWorkspaceFields form={form} />
        <CreateWorkspaceActions form={form} />
      </Flex>
    </Wrapper>
  )
}
