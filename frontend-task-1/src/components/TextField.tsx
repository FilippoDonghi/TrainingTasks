import {
  FormControl, FormErrorMessage, FormLabel, IconButton, Input, InputGroup,
  InputLeftElement, InputRightElement, type InputProps,
} from '@chakra-ui/react'
import { Eye, EyeOff, Search } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'

type TextFieldProps = Omit<InputProps, 'onChange' | 'value'> & {
  value: string
  onChange: (value: string) => void
  label?: string
  error?: string
  hiddenLabel?: boolean
  passwordToggle?: boolean
  accessory?: ReactNode
}

export function TextField({
  id, name, label, value, onChange, error, hiddenLabel, passwordToggle = true,
  accessory, type = 'text', isRequired, ...props
}: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? name ?? generatedId
  const [showPassword, setShowPassword] = useState(false)
  const canReveal = type === 'password' && passwordToggle
  const isSearch = type === 'search'
  const EyeIcon = showPassword ? Eye : EyeOff

  return (
    <FormControl id={inputId} isInvalid={!!error} isRequired={isRequired} maxW={isSearch ? 'searchField' : undefined}>
      {label && <FormLabel srOnly={hiddenLabel || undefined} w="fit-content" fontSize="sm" lineHeight="authLabel" m="0" mb="6px">{label}</FormLabel>}
      <InputGroup>
        {isSearch && (
          <InputLeftElement w="38px" h="authControl" color="app.muted" pointerEvents="none">
            <Search size={14} strokeWidth={0.875} absoluteStrokeWidth aria-hidden="true" />
          </InputLeftElement>
        )}
        <Input variant="auth" name={name} type={canReveal && showPassword ? 'text' : type} value={value}
          placeholder={label} pl={isSearch ? '10' : undefined} pr={canReveal ? '10' : undefined}
          onChange={(event) => onChange(event.target.value)} {...props} />
        {canReveal && (
          <InputRightElement w="10" h="authControl">
            <IconButton type="button" size="sm" variant="ghost" border="1px solid transparent"
              borderRadius="4px" color="app.muted" aria-controls={inputId}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((visible) => !visible)}
              icon={<EyeIcon size={16} aria-hidden="true" />}
            />
          </InputRightElement>
        )}
        {accessory}
      </InputGroup>
      {error && <FormErrorMessage color="app.danger">{error}</FormErrorMessage>}
    </FormControl>
  )
}
