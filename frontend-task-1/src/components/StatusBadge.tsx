import { Badge } from '@chakra-ui/react'

const badgeColors = {
  green: ['app.successBg', 'app.success'],
  purple: ['app.negotiationBg', 'app.negotiation'],
  red: ['app.lostBg', 'app.lost'],
  gray: ['app.canvas', 'app.muted'],
} as const

export function StatusBadge({ label, tone, compact, width }: {
  label: string
  tone: keyof typeof badgeColors
  compact?: boolean
  width?: string
}) {
  const [bg, color] = badgeColors[tone]
  return (
    <Badge display="inline-flex" alignItems="center" justifyContent="center" boxSizing="border-box" bg={bg} color={color}
      px={compact ? '2' : '3'} w={width} h={compact ? '22px' : '28px'} whiteSpace="nowrap"
      borderRadius="full" fontSize="xs" fontWeight="semibold" lineHeight={compact ? '22px' : '16px'} textTransform="none">{label}</Badge>
  )
}
