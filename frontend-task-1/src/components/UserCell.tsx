import { Avatar, Box, Flex, Text } from '@chakra-ui/react'

export function UserCell({ name, email, avatarUrl, compact }: { name: string; email: string; avatarUrl?: string; compact?: boolean }) {
  return (
    <Flex as="span" align="center" gap="3" textAlign="left" fontFamily="body" color="app.text" w={compact ? { sm: '181.88px' } : undefined}>
      <Avatar as="span" boxSize="36px" flexShrink={0} name={name} src={avatarUrl} bg="app.activeNav" color="app.success"
        sx={{ '& > [role=img]': { fontSize: '13px', lineHeight: '13px', fontWeight: 600 } }} />
      <Box as="span" display={compact ? { base: 'none', sm: 'block' } : 'block'} minW="0">
        <Text as="span" display="block" fontSize="sm" lineHeight="authLabel" fontWeight="medium">{name}</Text>
        <Text as="span" display="block" fontSize="xs" lineHeight="18px" color="app.muted" fontWeight="normal">{email}</Text>
      </Box>
    </Flex>
  )
}
