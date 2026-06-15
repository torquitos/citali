import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { ToastProvider } from '../context/ToastContext'
import AuthLayout from '../components/layout/AuthLayout'
import MainLayout from '../components/layout/MainLayout'
import LoginPage from '../pages/auth/LoginPage'
import DashboardPage from '../pages/dashboard/DashboardPage'
import ClientesListPage from '../pages/clientes/ClientesListPage'
import CalendarioPage from '../pages/calendario/CalendarioPage'
import NotFoundPage from '../pages/NotFoundPage'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/clientes" element={<ClientesListPage />} />
              <Route path="/calendario" element={<CalendarioPage />} />
              <Route path="/profesionales" element={<div className="text-center py-12 text-text-secondary">Módulo de Profesionales — Próximamente</div>} />
              <Route path="/citas" element={<div className="text-center py-12 text-text-secondary">Módulo de Citas — Próximamente</div>} />
              <Route path="/reportes" element={<div className="text-center py-12 text-text-secondary">Módulo de Reportes — Próximamente</div>} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
