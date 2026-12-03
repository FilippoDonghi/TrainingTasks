import { Box, Link } from '@chakra-ui/react'
import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router-dom'

export function NavItem({ label, to, icon, active }: {
  label: string
  to: string
  icon: ReactNode
  active?: boolean
}) {
  return (
    <Link as={RouterLink} to={to} aria-current={active ? 'page' : undefined}
      display="flex" alignItems="center" minH="authControl" px="3" gap="3" borderRadius="authControl"
      fontSize="sm" lineHeight="authLabel" color={active ? 'app.text' : 'app.inactiveNav'} fontWeight={active ? 'medium' : 'normal'}
      bg={active ? 'app.activeNav' : undefined} _hover={{ bg: 'app.activeNav', textDecoration: 'none' }}>
      <Box as="span" display="inline-flex" color={active ? 'app.text' : 'app.muted'} aria-hidden="true">{icon}</Box>
      {label}
    </Link>
  )
}
