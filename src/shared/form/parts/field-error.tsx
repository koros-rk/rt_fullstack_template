import { prettifyZodError } from '#/shared/lib/prettify-zod-error/prettify-zod-error.ts'
import { Text } from '@radix-ui/themes'
import { ClientOnly } from '@tanstack/react-router'
import type { FC } from 'react'
import { useMemo } from 'react'
import { useFieldContext } from '../model/form.model'

export const FieldError: FC = () => {
  const field = useFieldContext<string>()

  const namespace = field.form.formId
  const { isValid, isPristine } = field.state.meta

  const { error } = useMemo(() => {
    const [error, ...errors] = field.state.meta.errors
    return { error, errors }
  }, [field.state.meta.errors])

  if (isValid || isPristine) return null

  return (
    <ClientOnly>
      <Text
        size={'1'}
        color={'red'}
        weight={'regular'}
        style={{
          transform: 'translateY(100%)',
          position: 'absolute',
          bottom: -2,
          left: 0,
        }}
      >
        {prettifyZodError(error, namespace)}
      </Text>
    </ClientOnly>
  )
}
