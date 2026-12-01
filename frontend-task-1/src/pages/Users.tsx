import { Button, Flex, IconButton, Input, InputGroup, InputLeftElement, Stack, Text, chakra } from '@chakra-ui/react'
import { EllipsisVertical, Plus, Search } from 'lucide-react'
import { useState } from 'react'
import { DataTable, StatusBadge, UserCell } from '../components/WorkspaceUi'

const users = [
  { name: 'Phillip Gouse', email: 'phillip@example.com', project: 'Website redesign', revenue: '€ 200', status: 'negotiation' },
  { name: 'Allison Bergson', email: 'allison@example.com', project: 'Mobile app', revenue: '€ 1.250', status: 'negotiation' },
  { name: 'Craig Bergson', email: 'craig@example.com', project: 'Brand identity', revenue: '€ 480', status: 'won' },
  { name: 'Adison Franci', email: 'adison@example.com', project: 'Data dashboard', revenue: '€ 900', status: 'lost' },
  { name: 'Wilson Rosser', email: 'wilson@example.com', project: 'Webshop', revenue: '€ 2.100', status: 'won' },
] as const

const statuses = {
  negotiation: { label: 'In Negotiation', tone: 'purple', width: '106px' },
  won: { label: 'Closed - Won', tone: 'green', width: '103px' },
  lost: { label: 'Closed - Lost', tone: 'red', width: '102px' },
} as const

const columns = ['User', 'Project Name', 'Project Revenue', 'Status', '']
const columnWidths = [310.56, 229.55, 208.8, 216.44, 118.66].map((width) => `${width / 1084 * 100}%`)

export default function Users() {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const rows = users
    .filter(({ name, email }) => name.toLowerCase().includes(query) || email.toLowerCase().includes(query))
    .map(({ name, email, project, revenue, status }) => ({
      id: email,
      cells: [
        <UserCell name={name} email={email} />,
        <Text as="span" fontSize="sm" lineHeight="authBody">{project}</Text>,
        <Text as="span" fontSize="sm" lineHeight="authBody">{revenue}</Text>,
        <StatusBadge {...statuses[status]} />,
        <IconButton type="button" aria-label={`Actions for ${name}`} variant="ghost" isDisabled
          w="36px" minW="36px" h="36px" p="0" border="0" borderRadius="4px"
          bg="transparent" color="#27272A" _dark={{ color: 'gray.300' }} _disabled={{ opacity: 1 }}
          icon={<EllipsisVertical size={16} strokeWidth={1} absoluteStrokeWidth aria-hidden="true" />} />,
      ],
    }))

  return (
    <Stack as="main" spacing="6">
      <Flex align="center" justify="space-between" gap="4">
        <chakra.h1 textStyle="authHeading" textAlign="left" m="0">Users</chakra.h1>
        <Button type="button" variant="authPrimary" w="159px" border="0" isDisabled _disabled={{ opacity: 1 }}>
          <Plus size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" /> Add New User
        </Button>
      </Flex>

      <Stack bg="app.surface" border="1px solid" borderColor="app.border" borderRadius="authCard"
        p={{ base: '4', md: '6' }} spacing="4">
        <InputGroup maxW="320px">
          <InputLeftElement w="38px" h="authControl" color="app.muted" pointerEvents="none">
            <Search size={14} strokeWidth={0.875} absoluteStrokeWidth aria-hidden="true" />
          </InputLeftElement>
          <Input type="search" variant="auth" aria-label="Search by name or email" placeholder="Search by name or email"
            pl="40px" lineHeight="17px" value={search} onChange={(event) => setSearch(event.target.value)} />
        </InputGroup>
        {rows.length ? (
          <DataTable label="Users" columns={columns} columnWidths={columnWidths} minWidth="800px" rows={rows} />
        ) : (
          <Text role="status" m="0" fontSize="sm" color="app.muted">No users found.</Text>
        )}
      </Stack>
    </Stack>
  )
}
