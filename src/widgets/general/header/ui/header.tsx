import { authClient } from '#/app/server/better-auth/auth-client.ts'
import { HeaderAccount } from '#/widgets/general/header/ui/header-account.tsx'
import { HeaderAppearance } from '#/widgets/general/header/ui/header-appearance.tsx'
import { HeaderExit } from '#/widgets/general/header/ui/header-exit.tsx'
import { HeaderSignIn } from '#/widgets/general/header/ui/header-sign-in.tsx'
import { HeaderSignUp } from '#/widgets/general/header/ui/header-sign-up.tsx'
import { Box, Card, Flex, Heading, Skeleton } from '@radix-ui/themes'

export const Header = () => {
  const Session = authClient.useSession()

  return (
    <Box px={'4'} pt={'4'}>
      <Card style={{ height: '72px' }}>
        <Flex align={'center'} height={'100%'} justify={'between'}>
          <Heading>RT Fullstack Template</Heading>
          <Skeleton loading={Session.isPending}>
            <Flex gap={'6'} align={'center'}>
              {Session.data && <HeaderAccount />}
              {!Session.data && (
                <Flex gap={'2'}>
                  <HeaderSignUp />
                  <HeaderSignIn />
                </Flex>
              )}
              <Flex pr={'2'} gap={'4'}>
                <HeaderAppearance />
                {Session.data && <HeaderExit />}
              </Flex>
            </Flex>
          </Skeleton>
        </Flex>
      </Card>
    </Box>
  )
}
