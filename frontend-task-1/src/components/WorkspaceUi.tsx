import { Avatar, Badge, Box, Flex, Link, Table, Tbody, Td, Text, Th, Thead, Tr } from '@chakra-ui/react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router-dom'

export function NavItem({ label, to, icon: Icon, active, iconStroke = 1.22727 }: {
  label: string
  to?: string
  icon: LucideIcon
  active?: boolean
  iconStroke?: number
}) {
  const content = <><Box as={Icon} size={18} strokeWidth={iconStroke} absoluteStrokeWidth color={active ? 'app.text' : 'app.muted'} aria-hidden="true" />{label}</>
  const style = {
    display: 'flex', alignItems: 'center', minH: '44px', px: '3', gap: '3',
    borderRadius: 'authControl', fontSize: 'sm', lineHeight: 'authLabel',
    color: active ? 'app.text' : 'app.inactiveNav', fontWeight: active ? 'medium' : 'normal',
  }

  return to ? (
    <Link as={RouterLink} to={to} {...style} aria-current={active ? 'page' : undefined}
      bg={active ? 'app.activeNav' : undefined} _hover={{ bg: 'app.activeNav', textDecoration: 'none' }}>
      {content}
    </Link>
  ) : <Box {...style} aria-disabled="true">{content}</Box>
}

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

export function DataTable({ columns, columnWidths, rows, label, minWidth = '320px' }: {
  columns: string[]
  columnWidths?: string[]
  rows: { id: string; cells: ReactNode[] }[]
  label: string
  minWidth?: string
}) {
  return (
    <Box overflowX="auto" bg="app.surface" border="1px solid" borderColor="app.border" borderRadius="authControl" pb="0.5px">
      <Table variant="unstyled" layout={columnWidths ? 'fixed' : 'auto'} minW={columnWidths ? minWidth : undefined} aria-label={label}
        sx={{
          borderCollapse: 'separate', borderSpacing: 0,
          'th, td': { boxSizing: 'border-box', px: '6', py: '2', borderBottom: '1px solid', borderColor: 'app.border' },
          'th:not(:last-child), td:not(:last-child)': { borderRight: '1px solid', borderColor: 'app.border' },
        }}>
        {columnWidths && <colgroup>{columnWidths.map((width, index) => <col key={columns[index]} style={{ width }} />)}</colgroup>}
        <Thead bg="app.canvas">
          <Tr>{columns.map((column) => (
            <Th key={column} scope="col" h="44px" fontFamily="body" fontSize="13px" lineHeight="authLabel"
              fontWeight="normal" textTransform="none" letterSpacing="0" color="app.muted">{column}</Th>
          ))}</Tr>
        </Thead>
        <Tbody>
          {rows.map(({ id, cells }) => (
            <Tr key={id}>
              {cells.map((cell, index) => <Td key={columns[index]} h="64px">{cell}</Td>)}
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  )
}
