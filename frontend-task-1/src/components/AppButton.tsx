import { Button, type ButtonProps } from '@chakra-ui/react'
import { Plus } from 'lucide-react'

type AppButtonProps = Omit<ButtonProps, 'variant' | 'size'> & {
  variant?: 'primary' | 'secondary' | 'dark'
  size?: 'sm' | 'md'
}

export function AppButton({ variant = 'primary', size = 'md', ...props }: AppButtonProps) {
  return <Button type="button" variant={variant} size={size} h={size === 'sm' ? '9' : 'authButton'} {...props} />
}

export function AddButton({ children, ...props }: Omit<AppButtonProps, 'variant'>) {
  return (
    <AppButton border="0" {...props}>
      <Plus size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" /> {children}
    </AppButton>
  )
}
