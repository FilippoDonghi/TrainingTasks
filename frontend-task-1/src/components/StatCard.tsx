import { Box, Flex, Text } from '@chakra-ui/react'
import type { ReactNode } from 'react'
import { Card } from './Card'
import { StatusBadge } from './StatusBadge'

type StatCardProps = {
  icon: ReactNode
  value: string
  label: string
  change?: string
  valueWidth?: string
  changeWidth?: string
}

export function StatCard({ icon, value, label, change, valueWidth, changeWidth }: StatCardProps) {
  return (
    <Card display="flex" alignItems="center" gap="14px" p="5">
      <Flex boxSize="authControl" shrink={0} align="center" justify="center" borderRadius="full" bg="app.action" color="app.actionText">
        {icon}
      </Flex>
      <Box>
        <Flex align="center" wrap="wrap" gap="2">
          <Text fontFamily="heading" fontWeight="semibold" fontSize="xl" lineHeight="7" m="0" w={valueWidth}>{value}</Text>
          {change && <StatusBadge label={change} tone="green" width={changeWidth} compact />}
        </Flex>
        <Text fontSize="sm" lineHeight="authLabel" color="app.muted" m="0">{label}</Text>
      </Box>
    </Card>
  )
}
