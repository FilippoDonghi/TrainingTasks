import { Select, type SelectProps } from '@chakra-ui/react'
import { ChevronDown } from 'lucide-react'

type AppSelectProps = {
  label: string
  options: readonly { label: string; value: string }[]
  value: string
  onChange: (value: string) => void
  width?: SelectProps['w']
}

export function AppSelect({ label, options, value, onChange, width = '150px' }: AppSelectProps) {
  return (
    <Select aria-label={label} w={width} maxW="full" h="9" value={value}
      fontFamily="body" fontSize="13px" fontWeight="medium" lineHeight="authLabel"
      borderRadius="authControl" borderColor="app.border" bg="app.surface"
      sx={{ padding: '0 36px 0 10px', color: 'app.text' }}
      icon={<ChevronDown size={16} strokeWidth={1.33333} absoluteStrokeWidth />} iconSize="16px" iconColor="app.text"
      rootProps={{ sx: { '.chakra-select__icon-wrapper': { insetInlineEnd: '10px', width: '16px' } } }}
      onChange={(event) => onChange(event.target.value)}>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </Select>
  )
}
