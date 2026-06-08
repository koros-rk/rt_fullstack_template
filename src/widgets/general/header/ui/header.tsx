import { authClient } from '#/server/better-auth/auth-client.ts'
import { HeaderAppearance } from '#/widgets/general/header/ui/header-appearance.tsx'
import { HeaderMenu } from '#/widgets/general/header/ui/header-menu.tsx'
import { HeaderSignIn } from '#/widgets/general/header/ui/header-sign-in.tsx'
import { HeaderSignUp } from '#/widgets/general/header/ui/header-sign-up.tsx'
import { Box, Card, Flex, Heading } from '@radix-ui/themes'

export const Header = () => {
  const Session = authClient.useSession()

  return (
    <Box px={'4'} pt={'4'}>
      <Card>
        <Flex align={'center'} justify={'between'}>
          <Heading>RT Fullstack Template</Heading>
          <Flex gap={'6'} align={'center'}>
            {Session.data && <HeaderMenu />}
            {!Session.data && (
              <Flex gap={'2'}>
                <HeaderSignUp />
                <HeaderSignIn />
              </Flex>
            )}
            <Flex pr={'2'}>
              <HeaderAppearance />
            </Flex>
          </Flex>
        </Flex>
      </Card>
    </Box>
  )
}
