import { IconButton, InputRightElement } from '@chakra-ui/react'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthField, AuthForm } from '../components/AuthForm'
import { useAuth } from '../context/useAuth'
import { isEmail } from '../components/authValidation'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const EyeIcon = showPassword ? Eye : EyeOff

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    if (!isEmail(email) || !password.trim()) return

    login(email.trim(), password)
    navigate('/components', { replace: true })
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
      <AuthField name="email" label="Email" type="email" autoComplete="username" value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={submitted && !isEmail(email) ? 'Enter a valid email address.' : undefined}
      />
      <AuthField name="password" label="Password" type={showPassword ? 'text' : 'password'}
        autoComplete="current-password" value={password} pr="10"
        onChange={(event) => setPassword(event.target.value)}
        error={submitted && !password.trim() ? 'Enter your password.' : undefined}
        accessory={
          <InputRightElement w="10" h="authControl">
            <IconButton type="button" size="sm" variant="ghost" border="1px solid transparent"
              borderRadius="4px" color="app.muted" aria-controls="password"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((visible) => !visible)}
              icon={<EyeIcon size={16} />}
            />
          </InputRightElement>
        }
      />
    </AuthForm>
  )
}

export default Login
