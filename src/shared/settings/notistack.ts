import { Snackbar } from '#/shared/ui/snackbar/snackbar.tsx'
import type { SnackbarProviderProps } from 'notistack'

const SnackbarComponents: SnackbarProviderProps['Components'] = {
  default: Snackbar,
  error: Snackbar,
  success: Snackbar,
  warning: Snackbar,
  info: Snackbar,
}

export const NOTISTACK: SnackbarProviderProps = {
  Components: SnackbarComponents,
  anchorOrigin: { vertical: 'bottom', horizontal: 'right' },
  disableWindowBlurListener: true,
  maxSnack: 5,
}
