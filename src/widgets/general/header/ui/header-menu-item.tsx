import { Button, Flex } from '@radix-ui/themes'
import type { FC, ReactNode } from 'react'

interface HeaderMenuItemProps {
  label: string
  icon: ReactNode
  action: () => void
  danger?: boolean
}

export const HeaderMenuItem: FC<HeaderMenuItemProps> = ({
  label,
  icon,
  action,
  danger,
}) => {
  return (
    <Button
      onClick={action}
      size={'1'}
      variant={'ghost'}
      color={danger ? 'red' : undefined}
    >
      <Flex justify={'between'} width={'100%'} gap={'2'}>
        {label}
        {icon}
      </Flex>
    </Button>
  )
}
