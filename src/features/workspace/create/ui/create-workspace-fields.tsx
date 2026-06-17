import { InitialCreateWorkspaceState } from '#/features/workspace/create/model/create-workspace.state.ts'
import { withForm } from '#/shared/form/model/form.model.tsx'
import { Flex } from '@radix-ui/themes'

export const CreateWorkspaceFields = withForm({
  defaultValues: InitialCreateWorkspaceState,
  render: function LoginFields({ form }) {
    return (
      <Flex direction={'column'} gap={'5'}>
        <form.AppField name={'name'}>
          {(field) => <field.TextField placeholder={'Workspace Name'} />}
        </form.AppField>
      </Flex>
    )
  },
})
