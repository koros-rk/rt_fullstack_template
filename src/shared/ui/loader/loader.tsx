import { Box, Spinner } from '@radix-ui/themes'
import type { FC } from 'react'
import { memo } from 'react'

export const Loader: FC<{ disableLoader?: boolean }> = memo(
  ({ disableLoader }) => {
    return (
      <Box
        style={{
          position: 'absolute',
          zIndex: 1000,
          inset: 0,
          backgroundColor: `#000F0847`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '0 !important',
        }}
        onClick={(event) => event.stopPropagation()}
      >
        {!disableLoader && <Spinner size={'3'} />}
      </Box>
    )
  },
)
