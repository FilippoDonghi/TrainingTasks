import { Button, FormControl, FormErrorMessage, FormLabel, Input, InputGroup, Link, Stack, Text, chakra } from '@chakra-ui/react'
import type { InputProps } from '@chakra-ui/react'
import type { ReactNode, SubmitEventHandler } from 'react'
import { Link as RouterLink } from 'react-router-dom'

type AuthFormProps = {
  title: string
  description: string
  submitLabel: string
  footer: string
  linkLabel: string
  linkTo: string
  onSubmit: SubmitEventHandler<HTMLFormElement>
  children: ReactNode
}

export function AuthForm({ title, description, submitLabel, footer, linkLabel, linkTo, onSubmit, children }: AuthFormProps) {
  return (
    <Stack spacing="6" textAlign="center">
      <Stack spacing="2" mb="2">
        <chakra.h1 textStyle="authHeading" alignSelf="center" m="0">{title}</chakra.h1>
        <Text fontSize="sm" lineHeight="authBody" color="app.muted" m="0">{description}</Text>
      </Stack>
      <chakra.form display="flex" flexDirection="column" w="full" maxW="authForm" alignSelf="center" gap="4" onSubmit={onSubmit} noValidate>
        {children}
        <Button type="submit" variant="authPrimary" w="full" mt="2">{submitLabel}</Button>
      </chakra.form>
      <Text display="flex" justifyContent="center" flexWrap="wrap" columnGap="0.75px" ps="3px" fontSize="sm" lineHeight="authLabel" fontWeight="medium" m="0">
        {footer}
        <Link as={RouterLink} to={linkTo} color="inherit" fontWeight="semibold" textDecoration="underline" textUnderlineOffset="0px">
          {linkLabel}
        </Link>
      </Text>
    </Stack>
  )
}

type AuthFieldProps = InputProps & { name: string; label: string; error?: string; accessory?: ReactNode }

export function AuthField({ name, label, error, accessory, ...props }: AuthFieldProps) {
  return (
    <FormControl id={name} isRequired isInvalid={!!error}>
      <FormLabel srOnly>{label}</FormLabel>
      <InputGroup>
        <Input name={name} placeholder={label} variant="auth" {...props} />
        {accessory}
      </InputGroup>
      <FormErrorMessage color="app.danger">{error}</FormErrorMessage>
    </FormControl>
  )
}
