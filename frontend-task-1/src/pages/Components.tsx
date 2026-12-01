import {
  Box, Button, Flex, FormControl, FormLabel, GridItem, Input, Modal, ModalBody,
  ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Select,
  SimpleGrid, Stack, Text, chakra, useDisclosure,
} from '@chakra-ui/react'
import { ChevronDown, Euro, LayoutGrid, Plus } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Bar, BarChart, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { BarShapeProps } from 'recharts'
import { DataTable, NavItem, StatusBadge, UserCell } from '../components/WorkspaceUi'

const periods = ['This Week', 'This Month', 'This Year']
const weeklyVisits = [190, 340, 345, 80, 215]
// Match the exported plot while keeping the visit counts in the tooltip.
const weeklyBarHeights = [69.3, 123.47, 125.38, 28.35, 78.75]
const rows = [
  { id: 'rose', cells: [<UserCell name="Rose Meadows" email="rose@example.com" />, <StatusBadge label="In Negotiation" tone="purple" width="106px" />] },
  { id: 'carl', cells: [<UserCell name="Carl Meadows" email="carl@example.com" />, <StatusBadge label="Closed - Lost" tone="red" width="102px" />] },
]

function Demo({ title, wide, children }: { title: string; wide?: boolean; children: ReactNode }) {
  return (
    <GridItem colSpan={wide ? { base: 1, lg: 2 } : 1} minW="0" bg="app.surface"
      border="1px solid" borderColor="app.border" borderRadius="authCard" p="6">
      <Text as="h2" fontSize="xs" lineHeight="18px" fontWeight="normal" color="app.muted" m="0" mb="4">{title}</Text>
      {children}
    </GridItem>
  )
}

function PeriodSelect({ label, width = '150px', onChange }: { label: string; width?: string; onChange?: (period: string) => void }) {
  return (
    <Select aria-label={label} w={width} maxW="full" h="36px" defaultValue={periods[0]}
      fontFamily="body" fontSize="13px" fontWeight="medium" lineHeight="authLabel"
      borderRadius="authControl" borderColor="app.border" bg="app.surface"
      sx={{ padding: '0 36px 0 10px', color: 'app.text' }}
      icon={<ChevronDown size={16} strokeWidth={1.33333} absoluteStrokeWidth />} iconSize="16px" iconColor="app.text"
      rootProps={{ sx: { '.chakra-select__icon-wrapper': { insetInlineEnd: '10px', width: '16px' } } }}
      onChange={(event) => onChange?.(event.target.value)}>
      {periods.map((period) => <option key={period}>{period}</option>)}
    </Select>
  )
}

function ChartExample() {
  const [period, setPeriod] = useState(periods[0])
  const multiplier = [1, 0.8, 0.9][periods.indexOf(period)]
  const data = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, index) => ({
    day, visits: Math.round(weeklyVisits[index] * multiplier),
    height: weeklyBarHeights[index] * multiplier,
  }))

  return (
    <Stack border="1px solid" borderColor="app.border" borderRadius="authCard" bg="app.surface" p={{ base: '4', sm: '6' }} spacing="5" minW="0">
      <Flex justify="space-between" align="start" gap="4" wrap="wrap">
        <Box>
          <Text as="h3" fontFamily="heading" fontSize="lg" fontWeight="semibold" lineHeight="26px" m="0">User Overview</Text>
          <Text color="app.muted" fontSize="13px" lineHeight="authLabel" m="0" mt="0.5">+25% compared to last 30 days</Text>
        </Box>
        <PeriodSelect label="User Overview period" width="130px" onChange={setPeriod} />
      </Flex>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <XAxis dataKey="day" height={30} tickSize={0} tickMargin={8} tickLine={false} axisLine={false}
            tick={{ fontSize: 12, style: { lineHeight: '15px' }, fill: 'var(--chakra-colors-app-muted)' }} />
          <YAxis hide domain={[0, 130]} />
          <Tooltip cursor={false} formatter={(_, name, item) => [item.payload.visits, name]} />
          <Bar dataKey="height" name="New clients" barSize={18} isAnimationActive={false}
            shape={({ x, y, width, height, payload }: BarShapeProps) => (
              <Rectangle x={x} y={y} width={width} height={height} radius={[6, 6, 0, 0]}
                fill={payload.day === 'Wed' ? 'var(--chakra-colors-chart-purple)' : 'var(--chakra-colors-chart-muted)'} />
            )} />
        </BarChart>
      </ResponsiveContainer>
    </Stack>
  )
}

export default function Components() {
  const [view, setView] = useState('Grid View')
  const { isOpen, onOpen, onClose } = useDisclosure()

  return (
    <Stack as="main" spacing="6">
      <chakra.h1 textStyle="authHeading" textAlign="left" m="0">Components</chakra.h1>
      <SimpleGrid columns={{ base: 1, lg: 2, xl: 3 }} spacing="6">
        <Demo title="Button">
          <Button type="button" variant="authPrimary" w="151px" border="0">
            <Plus size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" /> Add Revenue
          </Button>
        </Demo>
        <Demo title="TextField">
          <FormControl id="demo-email">
            <FormLabel w="fit-content" fontSize="sm" lineHeight="authLabel" m="0" mb="6px">Email</FormLabel>
            <Input variant="auth" type="email" placeholder="Email" lineHeight="17px" />
          </FormControl>
        </Demo>
        <Demo title="Select"><PeriodSelect label="Example period" /></Demo>

        <Demo title="SegmentedToggle">
          <Flex gap="8.33px" role="group" aria-label="Example view">
            {['Grid View', 'List View'].map((option) => (
              <Button key={option} type="button" variant="ghost" border="0" aria-pressed={view === option}
                w={option === 'Grid View' ? '92px' : '89px'} h="36px" px="4" py="0" borderRadius="authControl"
                fontFamily="body" fontSize="13px" fontWeight="medium" lineHeight="authLabel"
                bg={view === option ? 'app.action' : 'transparent'} color={view === option ? 'app.actionText' : 'app.text'}
                _hover={{ bg: view === option ? 'app.actionHover' : 'app.canvas' }} onClick={() => setView(option)}>
                {option}
              </Button>
            ))}
          </Flex>
        </Demo>
        <Demo title="StatusBadge"><StatusBadge label="Closed - Won" tone="green" width="103px" /></Demo>
        <Demo title="UserCell"><UserCell name="Jane Cooper" email="janecooper@gmail.com" /></Demo>

        <Demo title="Card">
          <Box bg="app.canvas" border="1px solid" borderColor="app.border" borderRadius="authCard" p="6" fontSize="sm" lineHeight="authBody" color="app.muted">
            A plain container. Every tile on this page is one.
          </Box>
        </Demo>
        <Demo title="StatCard">
          <Flex align="center" gap="14px" bg="app.surface" border="1px solid" borderColor="app.border" borderRadius="authCard" p="5">
            <Flex boxSize="44px" shrink={0} align="center" justify="center" borderRadius="full" bg="app.action" color="app.actionText">
              <Euro size={18} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
            </Flex>
            <Box>
              <Flex align="center" wrap="wrap" gap="2">
                <Text fontFamily="heading" fontWeight="semibold" fontSize="xl" lineHeight="7" m="0" w="107px">€500.000</Text>
                <StatusBadge label="+20%" tone="green" width="50px" compact />
              </Flex>
              <Text fontSize="sm" lineHeight="authLabel" color="app.muted" m="0">Yearly Earnings</Text>
            </Box>
          </Flex>
        </Demo>
        <Demo title="NavItem"><NavItem label="Components" to="/components" icon={LayoutGrid} active /></Demo>

        <Demo title="DataTable" wide>
          <DataTable label="Example users" columns={['User', 'Status']} columnWidths={['57.56385%', '42.43615%']} rows={rows} />
        </Demo>
        <Demo title="Modal">
          <Button variant="outline" w="115px" h="40px" px="4" py="0" gap="2" borderColor="app.controlBorder" borderRadius="authControl"
            bg="app.surface" color="app.text" fontFamily="body" fontSize="sm" fontWeight="medium" lineHeight="authLabel"
            onClick={onOpen}>Open modal</Button>
        </Demo>
        <Demo title="ChartCard" wide><ChartExample /></Demo>
      </SimpleGrid>

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent bg="app.surface" borderRadius="authCard" mx="4">
          <ModalHeader fontFamily="heading">Delete Jane Cooper?</ModalHeader>
          <ModalCloseButton border="0" />
          <ModalBody fontSize="sm" color="app.muted">This user will lose access to all projects. This can’t be undone.</ModalBody>
          <ModalFooter gap="2">
            <Button variant="outline" borderColor="app.border" onClick={onClose}>Cancel</Button>
            <Button bg="app.text" color="app.surface" border="0" _hover={{ opacity: 0.8 }} onClick={onClose}>Delete</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Stack>
  )
}
