import type { SnackbarProviderProps } from 'notistack'

const SnackbarComponents: SnackbarProviderProps['Components'] = {}

export const NOTISTACK: SnackbarProviderProps = {
  Components: SnackbarComponents,
  anchorOrigin: { vertical: 'bottom', horizontal: 'right' },
  disableWindowBlurListener: true,
  maxSnack: 5,
}
