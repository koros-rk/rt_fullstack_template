import { useOrganization } from '#/entities/organization/client/queries/useOrganization.ts'
import { CreateWorkspace } from '#/features/workspace/create/ui/create-workspace.tsx'
import { Button, Dialog } from '@radix-ui/themes'
import { useEffect, useState } from 'react'

export const WorkspacesListCreate = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { data, isLoading, isSuccess, isError } = useOrganization()

  useEffect(() => {
    if (isError) setIsOpen(false)
  }, [isError])

  return (
    <Dialog.Root open={isOpen && isSuccess} onOpenChange={setIsOpen}>
      <Dialog.Trigger>
        <Button loading={isLoading}>Create Workspace</Button>
      </Dialog.Trigger>
      <Dialog.Content width={'320px'}>
        <Dialog.Title>Create Workspace</Dialog.Title>
        <CreateWorkspace
          organizationId={data?.organization?.id ?? ''}
          onSubmit={() => setIsOpen(false)}
        />
      </Dialog.Content>
    </Dialog.Root>
  )
}
