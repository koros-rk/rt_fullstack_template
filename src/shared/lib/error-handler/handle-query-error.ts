import { enqueueSnackbar } from 'notistack'

export const handleQueryError = (error: any) => {
  const message = error?.message ?? 'no_message'
  return enqueueSnackbar({
    variant: 'error',
    message,
    persist: true,
  })
}
