import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function AuthLayout() {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <h1 className="text-2xl font-bold text-text">Agendia</h1>
          <p className="text-text-secondary mt-1">Gestión de Citas y Agendas</p>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
