import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

function PublicRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()

  return isAuthenticated ? <Navigate to="/components" replace /> : children
}

export default PublicRoute
