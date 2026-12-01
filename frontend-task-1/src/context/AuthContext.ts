import { createContext } from 'react'

export type User = {
  email: string
  password: string
} | null

export type Registration = {
  name: string
  email: string
  password: string
  phone: string
  dateOfBirth: string
}

type AuthContextValue = {
  user: User
  isAuthenticated: boolean
  login: (email: string, password: string) => void
  register: (details: Registration) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
