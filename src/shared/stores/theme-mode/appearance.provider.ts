import { appearanceStore } from '#/shared/stores/theme-mode/appearance.store.ts'
import type { Appearance } from '#/shared/stores/theme-mode/appearance.types.ts'

import type { PropsWithChildren } from 'react'
import { useRef } from 'react'

type Props = PropsWithChildren<{
  appearance: Appearance
}>

export function AppearanceProvider({ appearance, children }: Props) {
  const initialized = useRef(false)

  if (!initialized.current) {
    appearanceStore.hydrate(appearance)
    initialized.current = true
  }

  return children
}
