import { Button, Flex } from '@chakra-ui/react'

type SegmentedToggleProps = {
  label?: string
  options: readonly (string | { label: string; width: string })[]
  value: string
  onChange: (value: string) => void
}

export function SegmentedToggle({ label, options, value, onChange }: SegmentedToggleProps) {
  return (
    <Flex gap="8.33px" role="group" aria-label={label}>
      {options.map((option) => {
        const { label, width } = typeof option === 'string' ? { label: option, width: undefined } : option
        const active = value === label
        return (
          <Button key={label} type="button" variant="ghost" border="0" aria-pressed={active}
            w={width} h="9" px="4" py="0" borderRadius="authControl"
            fontFamily="body" fontSize="13px" fontWeight="medium" lineHeight="authLabel"
            bg={active ? 'app.action' : 'transparent'} color={active ? 'app.actionText' : 'app.text'}
            _hover={{ bg: active ? 'app.actionHover' : 'app.canvas' }} onClick={() => onChange(label)}>
            {label}
          </Button>
        )
      })}
    </Flex>
  )
}
