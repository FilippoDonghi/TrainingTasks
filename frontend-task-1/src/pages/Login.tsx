import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { AuthForm } from '../components/AuthForm'
import { TextField } from '../components/TextField'
import { useAuth } from '../context/useAuth'
import { isEmail } from '../components/authValidation'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const { login } = useAuth()

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    if (!isEmail(email) || !password.trim()) return

    login(email.trim(), password)
  }

  return (
    <AuthForm
      title="Welcome"
      description="Great to see you! Please enter your account details."
      submitLabel="Login"
      footer="Don't have an account?"
      linkLabel="Sign Up"
      linkTo="/register"
      onSubmit={handleSubmit}
    >
      <TextField name="email" label="Email" type="email" autoComplete="username" value={email}
        onChange={setEmail} hiddenLabel isRequired
        error={submitted && !isEmail(email) ? 'Enter a valid email address.' : undefined}
      />
      <TextField name="password" label="Password" type="password" autoComplete="current-password" value={password}
        onChange={setPassword} hiddenLabel isRequired
        error={submitted && !password.trim() ? 'Enter your password.' : undefined}
      />
    </AuthForm>
  )
}
