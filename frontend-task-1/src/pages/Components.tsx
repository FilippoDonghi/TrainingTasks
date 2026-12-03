import { GridItem, SimpleGrid, Stack, Text, chakra, useDisclosure } from '@chakra-ui/react'
import { Euro, LayoutGrid } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { AddButton, AppButton } from '../components/AppButton'
import { AppSelect } from '../components/AppSelect'
import { Card } from '../components/Card'
import { DataTable } from '../components/DataTable'
import { Modal } from '../components/Modal'
import { NavItem } from '../components/NavItem'
import { OverviewChart } from '../components/OverviewChart'
import { SegmentedToggle } from '../components/SegmentedToggle'
import { StatCard } from '../components/StatCard'
import { StatusBadge } from '../components/StatusBadge'
import { TextField } from '../components/TextField'
import { UserCell } from '../components/UserCell'
import { demoProfile, projectStatuses } from '../data/users'
import { periods } from '../data/overview'

const views = [{ label: 'Grid View', width: '92px' }, { label: 'List View', width: '89px' }]
const rows = [
  { id: 'rose', cells: [<UserCell name="Rose Meadows" email="rose@example.com" />, <StatusBadge {...projectStatuses.negotiation} />] },
  { id: 'carl', cells: [<UserCell name="Carl Meadows" email="carl@example.com" />, <StatusBadge {...projectStatuses.lost} />] },
]

function DemoTile({ title, wide, children }: { title: string; wide?: boolean; children: ReactNode }) {
  return (
    <GridItem colSpan={wide ? { base: 1, lg: 2 } : 1} minW="0" layerStyle="card" p="6">
      <Text as="h2" fontSize="xs" lineHeight="18px" fontWeight="normal" color="app.muted" m="0" mb="4">{title}</Text>
      {children}
    </GridItem>
  )
}

export default function Components() {
  const [email, setEmail] = useState('')
  const [period, setPeriod] = useState(periods[0].value)
  const [view, setView] = useState('Grid View')
  const { isOpen, onOpen, onClose } = useDisclosure()

  return (
    <Stack as="main" spacing="6">
      <chakra.h1 textStyle="authHeading" textAlign="left" m="0">Components</chakra.h1>
      <SimpleGrid columns={{ base: 1, lg: 2, xl: 3 }} spacing="6">
        <DemoTile title="Button">
          <AddButton w="151px">Add Revenue</AddButton>
        </DemoTile>
        <DemoTile title="TextField">
          <TextField id="demo-email" label="Email" type="email" lineHeight="17px" value={email} onChange={setEmail} />
        </DemoTile>
        <DemoTile title="Select">
          <AppSelect label="Example period" options={periods} value={period} onChange={setPeriod} />
        </DemoTile>
        <DemoTile title="SegmentedToggle">
          <SegmentedToggle label="Example view" options={views} value={view} onChange={setView} />
        </DemoTile>
        <DemoTile title="StatusBadge"><StatusBadge {...projectStatuses.won} /></DemoTile>
        <DemoTile title="UserCell"><UserCell {...demoProfile} /></DemoTile>
        <DemoTile title="Card">
          <Card bg="app.canvas" fontSize="sm" lineHeight="authBody" color="app.muted">
            A plain container. Every tile on this page is one.
          </Card>
        </DemoTile>
        <DemoTile title="StatCard">
          <StatCard label="Yearly Earnings" value="€500.000" change="+20%" valueWidth="107px" changeWidth="50px"
            icon={<Euro size={18} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />} />
        </DemoTile>
        <DemoTile title="NavItem">
          <NavItem label="Components" to="/components" icon={<LayoutGrid size={18} strokeWidth={1.22727} absoluteStrokeWidth />} active />
        </DemoTile>
        <DemoTile title="DataTable" wide>
          <DataTable label="Example users" columns={['User', 'Status']} columnWidths={['57.56385%', '42.43615%']} rows={rows} />
        </DemoTile>
        <DemoTile title="Modal">
          <AppButton variant="secondary" w="115px" onClick={onOpen}>Open modal</AppButton>
        </DemoTile>
        <DemoTile title="ChartCard" wide><OverviewChart /></DemoTile>
      </SimpleGrid>

      <Modal open={isOpen} onClose={onClose} title={`Delete ${demoProfile.name}?`} footer={
        <>
          <AppButton variant="secondary" borderColor="app.border" onClick={onClose}>Cancel</AppButton>
          <AppButton variant="dark" border="0" onClick={onClose}>Delete</AppButton>
        </>
      }>
        This user will lose access to all projects. This can’t be undone.
      </Modal>
    </Stack>
  )
}
