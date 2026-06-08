import { useOrganization } from '#/entities/organization/queries/organization/useOrganization.ts'
import {
  Box,
  Card,
  Flex,
  Heading,
  ScrollArea,
  Skeleton,
  Text,
} from '@radix-ui/themes'
import JsonView from '@uiw/react-json-view'
import { basicTheme } from '@uiw/react-json-view/basic'
import type { CSSProperties } from 'react'

export const ActiveOrganization = () => {
  const { data, isSuccess } = useOrganization()

  if (!isSuccess) return <Skeleton style={{ flexGrow: '1', height: '100%' }} />

  return (
    <Flex flexGrow={'1'} direction={'column'}>
      <Card style={{ height: '100%' }}>
        {data.organization !== null && (
          <Flex direction={'column'} gap={'4'} height={'100%'}>
            <Heading size={'4'}>{data.organization.name}</Heading>
            <Box flexGrow={'1'} position={'relative'}>
              <Box position={'absolute'} inset={'0'}>
                <ScrollArea>
                  <JsonView
                    value={{ org_1: data, data }}
                    style={basicTheme as CSSProperties}
                    displayDataTypes={false}
                  />
                </ScrollArea>
              </Box>
            </Box>
          </Flex>
        )}
        {data.organization === null && (
          <Flex height={'100%'}>
            <Text m={'auto'}>No Active Organization</Text>
          </Flex>
        )}
      </Card>
    </Flex>
  )
}
