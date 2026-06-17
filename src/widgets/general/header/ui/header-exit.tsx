import { useSignOut } from '#/entities/authorization/client/mutations/useSignOut.ts'
import { ExitIcon } from '@radix-ui/react-icons'
import { IconButton } from '@radix-ui/themes'
import type { FC } from 'react'

export const HeaderExit: FC = () => {
  const SignOut = useSignOut()

  return (
    <IconButton
      onClick={() => SignOut.mutate()}
      variant={'ghost'}
      color={'red'}
      size={'1'}
    >
      <ExitIcon />
    </IconButton>
  )
}
