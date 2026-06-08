import type { Appearance } from '#/shared/stores/theme-mode/appearance.types.ts'
import { APPEARANCE_COOKIE_NAME } from '#/shared/stores/theme-mode/appearance.types.ts'
import { createIsomorphicFn } from '@tanstack/react-start'

export const getAppearanceCookie = createIsomorphicFn()
  .server(async () => {
    const { getCookie } = await import('@tanstack/react-start/server')

    return (
      (getCookie(APPEARANCE_COOKIE_NAME) as 'light' | 'dark' | undefined) ??
      'light'
    )
  })
  .client(() => {
    const match = document.cookie.match(
      new RegExp(`(^| )${APPEARANCE_COOKIE_NAME}=([^;]+)`),
    )

    return (match?.[2] as 'light' | 'dark' | undefined) ?? 'light'
  })

export const setAppearanceCookie = createIsomorphicFn()
  .server(async (appearance: Appearance) => {
    const { setCookie } = await import('@tanstack/react-start/server')

    setCookie(APPEARANCE_COOKIE_NAME, appearance, {
      path: '/',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365,
    })
  })
  .client((appearance: Appearance) => {
    document.cookie = [
      `${APPEARANCE_COOKIE_NAME}=${appearance}`,
      'path=/',
      'max-age=31536000',
      'samesite=lax',
    ].join('; ')
  })
