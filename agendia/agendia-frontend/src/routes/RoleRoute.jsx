import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function RoleRoute({ allowedRoles, children }) {
  const { usuario } = useAuth()

  if (!usuario || !allowedRoles.includes(usuario.rol)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}
