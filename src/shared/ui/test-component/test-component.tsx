import type { FC } from 'react'
import React from 'react'

export interface TestComponentProps {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'small' | 'medium' | 'large'
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

export const TestComponent: FC<TestComponentProps> = ({
  children,
  ...props
}) => {
  return <button {...props}>{children}</button>
}
