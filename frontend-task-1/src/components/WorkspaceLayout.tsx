import { Box, Button, Flex, Grid, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react'
import { ChevronDown, LayoutGrid, ListTodo, LogOut, Menu as MenuIcon, Users } from 'lucide-react'
import { Link as RouterLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import ThemeToggle from './ThemeToggle'
import { demoProfile } from '../data/users'
import { NavItem } from './NavItem'
import { UserCell } from './UserCell'

const pages = [
  { label: 'Components', path: '/components', Icon: LayoutGrid },
  { label: 'Users', path: '/users', Icon: Users },
  { label: 'Todo', path: '/todo', Icon: ListTodo, iconStroke: 1.5 },
]

function WorkspaceLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <Grid gridTemplateColumns={{ base: 'minmax(0, 1fr)', md: '240px minmax(0, 1fr)' }} minH="100dvh">
      <Stack as="aside" display={{ base: 'none', md: 'flex' }} spacing="6px" bg="app.surface" borderRight="1px solid" borderColor="app.border" px="4" py="6">
        <Text m="0" px="3" pb="6" fontFamily="heading" fontSize="md" lineHeight="6" fontWeight="semibold">Trainee Docs</Text>
        <Stack as="nav" aria-label="Main navigation" spacing="6px">
          {pages.map(({ label, path, Icon, iconStroke = 1.22727 }) => (
            <NavItem key={label} label={label} to={path} active={path === pathname}
              icon={<Icon size={18} strokeWidth={iconStroke} absoluteStrokeWidth />} />
          ))}
        </Stack>
      </Stack>

      <Box minW="0">
        <Flex as="header" h="72px" boxSizing="border-box" align="center" justify={{ base: 'space-between', md: 'flex-end' }} px={{ base: '4', md: '8' }} bg="app.surface" borderBottom="1px solid" borderColor="app.border">
          <Flex display={{ base: 'flex', md: 'none' }} align="center" gap="2">
            <Menu>
              <MenuButton as={Button} variant="ghost" border="0" aria-label="Open navigation" px="2"><MenuIcon size={20} /></MenuButton>
              <MenuList bg="app.surface" borderColor="app.border">
                {pages.map(({ label, path, Icon }) => (
                  <MenuItem key={label} as={RouterLink} to={path} aria-current={path === pathname ? 'page' : undefined}
                    icon={<Icon size={16} />}>{label}</MenuItem>
                ))}
              </MenuList>
            </Menu>
            <Text fontWeight="semibold" m="0">Trainee Docs</Text>
          </Flex>
          <Menu>
            <MenuButton as={Button} variant="ghost" bg="transparent" border="0" p="0" h="auto" minW="0" aria-label="Account menu">
              <Flex as="span" align="center" gap="2" textAlign="left">
                <UserCell {...demoProfile} compact />
                <Box as={ChevronDown} boxSize="16px" strokeWidth={1.5} absoluteStrokeWidth size={16} color="app.muted" aria-hidden="true" />
              </Flex>
            </MenuButton>
            <MenuList bg="app.surface" borderColor="app.border">
              <Box px="3" py="2"><ThemeToggle /></Box>
              <MenuItem icon={<LogOut size={16} />} onClick={handleLogout}>Logout</MenuItem>
            </MenuList>
          </Menu>
        </Flex>
        <Box p={{ base: '4', md: '8' }}><Outlet /></Box>
      </Box>
    </Grid>
  )
}

export default WorkspaceLayout
