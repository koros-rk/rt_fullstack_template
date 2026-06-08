import { DotFilledIcon, InfoCircledIcon } from '@radix-ui/react-icons';
import { Flex, Text, Tooltip } from '@radix-ui/themes';

export const PasswordTooltip = () => {
  const Content = () => (
    <Flex gap={'1'} direction={'column'}>
      <Text size={'1'} weight={'bold'}>
        Password requirements
      </Text>
      <Flex>
        <DotFilledIcon />
        <Text size={'1'} weight={'regular'}>
          12 - 16 characters
        </Text>
      </Flex>
      <Flex>
        <DotFilledIcon />
        <Text size={'1'} weight={'regular'}>
          at least 1 uppercase letter
        </Text>
      </Flex>
      <Flex>
        <DotFilledIcon />
        <Text size={'1'} weight={'regular'}>
          at least 1 lowercase letter
        </Text>
      </Flex>
      <Flex>
        <DotFilledIcon />
        <Text size={'1'} weight={'regular'}>
          at least 1 number
        </Text>
      </Flex>
      <Flex>
        <DotFilledIcon />
        <Text size={'1'} weight={'regular'}>
          At least 1 special character:
          <br /> [ . ! @ # $ % ^ & * ( ) , . ? " : {} &lt; &gt; | - ]
        </Text>
      </Flex>
    </Flex>
  );

  return (
    <Tooltip content={<Content />}>
      <InfoCircledIcon
        color={'teal'}
        style={{ marginLeft: '6px', transform: 'translateY(15%)' }}
      />
    </Tooltip>
  );
};
