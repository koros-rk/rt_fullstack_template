import { useSignOut } from '#/entities/authorization/mutations/useSignOut.ts'
import { HeaderMenuItem } from '#/widgets/general/header/ui/header-menu-item.tsx'
import { HeaderMenuTrigger } from '#/widgets/general/header/ui/header-menu-trigger.tsx'
import { ExitIcon } from '@radix-ui/react-icons'
import { Flex, Inset, Popover } from '@radix-ui/themes'

export const HeaderMenu = () => {
  const SignOut = useSignOut()

  return (
    <Popover.Root>
      <HeaderMenuTrigger />
      <Popover.Content
        align={'end'}
        style={{ width: '180px', marginTop: '16px' }}
      >
        <Inset>
          <Flex py={'2'} px={'3'} direction={'column'}>
            <HeaderMenuItem
              label={'Exit'}
              icon={<ExitIcon />}
              action={() => SignOut.mutate({})}
              danger
            />
          </Flex>
        </Inset>
      </Popover.Content>
    </Popover.Root>
  )
}
