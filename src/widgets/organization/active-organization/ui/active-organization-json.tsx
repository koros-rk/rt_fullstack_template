import { Box, ScrollArea } from '@radix-ui/themes'
import JsonView from '@uiw/react-json-view'
import { basicTheme } from '@uiw/react-json-view/basic'
import type { CSSProperties, FC } from 'react'

interface Props {
  json: any
}

export const ActiveOrganizationJson: FC<Props> = ({ json }) => {
  return (
    <Box flexGrow={'1'} position={'relative'}>
      <Box position={'absolute'} inset={'0'}>
        <ScrollArea>
          <JsonView
            value={json}
            style={basicTheme as CSSProperties}
            displayDataTypes={false}
          />
        </ScrollArea>
      </Box>
    </Box>
  )
}
