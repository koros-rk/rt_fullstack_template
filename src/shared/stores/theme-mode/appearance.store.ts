import type {
  Appearance,
  AppearanceListener,
} from '#/shared/stores/theme-mode/appearance.types.ts'

class AppearanceStore {
  private appearance: Appearance = 'light'

  private listeners = new Set<AppearanceListener>()

  subscribe = (listener: AppearanceListener) => {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  getSnapshot = () => {
    return this.appearance
  }

  setAppearance = (appearance: Appearance) => {
    if (appearance === this.appearance) {
      return
    }

    this.appearance = appearance

    this.listeners.forEach((listener) => listener())
  }

  hydrate = (appearance: Appearance) => {
    this.appearance = appearance
  }
}

export const appearanceStore = new AppearanceStore()
