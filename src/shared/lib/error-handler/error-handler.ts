import { enqueueSnackbar } from 'notistack'

export const errorHandler = (error: any) => {
  const message = error?.message ?? 'no_message'
  return enqueueSnackbar({
    variant: 'error',
    message,
  })
}
