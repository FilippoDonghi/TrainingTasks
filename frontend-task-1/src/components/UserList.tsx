import { IconButton, Text } from '@chakra-ui/react'
import { EllipsisVertical } from 'lucide-react'
import { useState } from 'react'
import { Card } from './Card'
import { DataTable } from './DataTable'
import { StatusBadge } from './StatusBadge'
import { TextField } from './TextField'
import { UserCell } from './UserCell'
import { projectStatuses, type UserRecord } from '../data/users'

const columns = ['User', 'Project Name', 'Project Revenue', 'Status', '']
const columnWidths = [310.56, 229.55, 208.8, 216.44, 118.66].map((width) => `${width / 1084 * 100}%`)
const searchLabel = 'Search by name or email'

export function UserList({ label, people }: { label: string; people: readonly UserRecord[] }) {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const visible = people.filter(({ name, email }) => name.toLowerCase().includes(query) || email.toLowerCase().includes(query))
  const rows = visible.map(({ name, email, project, revenue, status }) => ({
    id: email,
    cells: [
      <UserCell name={name} email={email} />,
      <Text as="span" fontSize="sm" lineHeight="authBody">{project}</Text>,
      <Text as="span" fontSize="sm" lineHeight="authBody">{revenue}</Text>,
      <StatusBadge {...projectStatuses[status]} />,
      <UserActions name={name} />,
    ],
  }))

  return (
    <Card display="flex" flexDirection="column" gap="4" p={{ base: '4', md: '6' }}>
      <TextField type="search" aria-label={searchLabel} placeholder={searchLabel} lineHeight="17px"
        value={search} onChange={setSearch} />
      {rows.length ? (
        <DataTable label={label} columns={columns} columnWidths={columnWidths} minWidth="800px" rows={rows} />
      ) : (
        <Text role="status" m="0" fontSize="sm" color="app.muted">No users found.</Text>
      )}
    </Card>
  )
}

function UserActions({ name }: { name: string }) {
  return (
    <IconButton type="button" aria-label={`Actions for ${name}`} variant="ghost" isDisabled
      w="9" minW="9" h="9" p="0" border="0" borderRadius="4px"
      bg="transparent" color="app.rowAction" _disabled={{ opacity: 1 }}
      icon={<EllipsisVertical size={16} strokeWidth={1} absoluteStrokeWidth aria-hidden="true" />} />
  )
}
