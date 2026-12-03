import { InputLeftElement } from '@chakra-ui/react'
import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { AuthForm } from '../components/AuthForm'
import { TextField } from '../components/TextField'
import type { Registration } from '../context/AuthContext'
import { useAuth } from '../context/useAuth'
import { isAdult, isEmail, isPhoneNumber } from '../components/authValidation'

const fields = [
  { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
  { name: 'phone', label: 'Phone Number', type: 'tel', autoComplete: 'tel' },
  { name: 'dateOfBirth', label: 'Date Of Birth', type: 'date', autoComplete: 'bday' },
] as const

export default function Register() {
  const [values, setValues] = useState<Registration>({ name: '', email: '', password: '', phone: '', dateOfBirth: '' })
  const [submitted, setSubmitted] = useState(false)
  const { register } = useAuth()
  const errors = {
    name: values.name.trim() ? '' : 'Enter your full name',
    email: isEmail(values.email) ? '' : 'Enter a valid email address',
    password: values.password.trim() ? '' : 'Enter a password',
    phone: isPhoneNumber(values.phone) ? '' : 'Enter a valid phone number',
    dateOfBirth: isAdult(values.dateOfBirth) ? '' : 'Enter a date of birth',
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    if (Object.values(errors).some(Boolean)) return

    register({ ...values, email: values.email.trim() })
  }

  return (
    <AuthForm title="Sign up!" description="Register to our service to be able to invite clients!"
      submitLabel="Register" footer="Already have an account?" linkLabel="Log In" linkTo="/login"
      onSubmit={handleSubmit}
    >
      {fields.map((field) => {
        const emptyDate = field.type === 'date' && !values.dateOfBirth
        return (
          <TextField key={field.name} {...field} value={values[field.name]}
            onChange={(value) => setValues((current) => ({ ...current, [field.name]: value }))}
            hiddenLabel isRequired passwordToggle={false}
            error={submitted ? errors[field.name] : undefined}
            sx={emptyDate ? {
              '&:not(:focus)::-webkit-datetime-edit, &:not(:focus)::-webkit-calendar-picker-indicator': { opacity: 0 },
              '&:focus + span': { display: 'none' },
            } : undefined}
            accessory={emptyDate && (
              <InputLeftElement as="span" w="auto" h="authControl" ps="3" fontSize="sm" color="app.muted" pointerEvents="none" aria-hidden="true">
                Date Of Birth
              </InputLeftElement>
            )}
          />
        )
      })}
    </AuthForm>
  )
}
