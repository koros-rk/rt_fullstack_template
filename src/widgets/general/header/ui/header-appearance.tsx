import { setAppearanceCookie } from '#/shared/stores/theme-mode/appearance.actions.ts'
import { useAppearance } from '#/shared/stores/theme-mode/appearance.hook.ts'
import { appearanceStore } from '#/shared/stores/theme-mode/appearance.store.ts'
import { MoonIcon, SunIcon } from '@radix-ui/react-icons'
import { IconButton } from '@radix-ui/themes'
import { ClientOnly } from '@tanstack/react-router'

export const HeaderAppearance = () => {
  const appearance = useAppearance()

  const toggleAppearance = async () => {
    const to_appearance = appearance === 'dark' ? 'light' : 'dark'

    await setAppearanceCookie(to_appearance)
    appearanceStore.setAppearance(to_appearance)
  }

  return (
    <ClientOnly>
      <IconButton onClick={toggleAppearance} variant={'ghost'}>
        {appearance === 'dark' && <SunIcon />}
        {appearance === 'light' && <MoonIcon />}
      </IconButton>
    </ClientOnly>
  )
}
