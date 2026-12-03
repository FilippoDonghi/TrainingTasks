import { Box, Flex, Text } from '@chakra-ui/react'
import type { ReactNode } from 'react'
import { Card } from './Card'

export function ChartCard({ title, subtitle, actions, children }: {
  title: string
  subtitle?: string
  actions?: ReactNode
  children: ReactNode
}) {
  return (
    <Card display="flex" flexDirection="column" gap="5" minW="0" p={{ base: '4', sm: '6' }}>
      <Flex justify="space-between" align="start" gap="4" wrap="wrap">
        <Box>
          <Text as="h3" fontFamily="heading" fontSize="lg" fontWeight="semibold" lineHeight="26px" m="0">{title}</Text>
          {subtitle && <Text color="app.muted" fontSize="13px" lineHeight="authLabel" m="0" mt="0.5">{subtitle}</Text>}
        </Box>
        {actions}
      </Flex>
      {children}
    </Card>
  )
}
