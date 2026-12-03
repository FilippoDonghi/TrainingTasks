import { Box, Table, Tbody, Td, Th, Thead, Tr } from '@chakra-ui/react'
import type { ReactNode } from 'react'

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
