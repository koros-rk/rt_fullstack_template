import { appearanceStore } from '#/shared/stores/theme-mode/appearance.store.ts'
import { useSyncExternalStore } from 'react'


export const useAppearance = () => {
  return useSyncExternalStore(
    appearanceStore.subscribe,
    appearanceStore.getSnapshot,
    appearanceStore.getSnapshot,
  )
}
