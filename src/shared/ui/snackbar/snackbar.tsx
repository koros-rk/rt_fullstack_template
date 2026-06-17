import { RADIX_THEME } from '#/shared/settings/radix-theme.ts'
import {
  CheckCircledIcon,
  CrossCircledIcon,
  ExclamationTriangleIcon,
  InfoCircledIcon,
} from '@radix-ui/react-icons'
import { Callout, Theme } from '@radix-ui/themes'
import '@radix-ui/themes/styles.css'
import type { CustomContentProps } from 'notistack'
import { forwardRef } from 'react'
import { match } from 'ts-pattern'

export const Snackbar = forwardRef<HTMLDivElement, CustomContentProps>(
  (props, ref) => {
    const color = match(props.variant)
      .returnType<Callout.RootProps['color']>()
      .with('error', () => 'red')
      .with('success', () => 'green')
      .with('info', () => 'blue')
      .with('warning', () => 'yellow')
      .with('default', () => undefined)
      .exhaustive()

    return (
      <Theme style={{ minHeight: 'auto' }} {...RADIX_THEME}>
        <Callout.Root color={color} ref={ref}>
          <Callout.Icon>
            {(props.variant === 'default' || props.variant === 'info') && (
              <InfoCircledIcon />
            )}
            {props.variant === 'success' && <CheckCircledIcon />}
            {props.variant === 'error' && <CrossCircledIcon />}
            {props.variant === 'warning' && <ExclamationTriangleIcon />}
          </Callout.Icon>
          <Callout.Text>{props.message}</Callout.Text>
        </Callout.Root>
      </Theme>
    )
  },
)
