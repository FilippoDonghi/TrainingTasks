export const demoProfile = { name: 'Jane Cooper', email: 'janecooper@gmail.com' }

export const projectStatuses = {
  negotiation: { label: 'In Negotiation', tone: 'purple', width: '106px' },
  won: { label: 'Closed - Won', tone: 'green', width: '103px' },
  lost: { label: 'Closed - Lost', tone: 'red', width: '102px' },
} as const

export type UserRecord = {
  name: string
  email: string
  project: string
  revenue: string
  status: keyof typeof projectStatuses
}

export const users: readonly UserRecord[] = [
  { name: 'Phillip Gouse', email: 'phillip@example.com', project: 'Website redesign', revenue: '€ 200', status: 'negotiation' },
  { name: 'Allison Bergson', email: 'allison@example.com', project: 'Mobile app', revenue: '€ 1.250', status: 'negotiation' },
  { name: 'Craig Bergson', email: 'craig@example.com', project: 'Brand identity', revenue: '€ 480', status: 'won' },
  { name: 'Adison Franci', email: 'adison@example.com', project: 'Data dashboard', revenue: '€ 900', status: 'lost' },
  { name: 'Wilson Rosser', email: 'wilson@example.com', project: 'Webshop', revenue: '€ 2.100', status: 'won' },
]
