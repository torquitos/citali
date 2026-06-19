import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { ToastProvider } from '../context/ToastContext'
import RoleRoute from './RoleRoute'
import AuthLayout from '../components/layout/AuthLayout'
import MainLayout from '../components/layout/MainLayout'
import LoginPage from '../pages/auth/LoginPage'
import DashboardPage from '../pages/dashboard/DashboardPage'
import ClientesListPage from '../pages/clientes/ClientesListPage'
import ClienteNewPage from '../pages/clientes/ClienteNewPage'
import ClienteEditPage from '../pages/clientes/ClienteEditPage'
import ClienteDetailPage from '../pages/clientes/ClienteDetailPage'
import CalendarioPage from '../pages/calendario/CalendarioPage'
import ReportesPage from '../pages/reportes/ReportesPage'
import UsuariosListPage from '../pages/usuarios/UsuariosListPage'
import UsuarioNewPage from '../pages/usuarios/UsuarioNewPage'
import UsuarioEditPage from '../pages/usuarios/UsuarioEditPage'
import ProfesionalesListPage from '../pages/profesionales/ProfesionalesListPage'
import ProfesionalNewPage from '../pages/profesionales/ProfesionalNewPage'
import ProfesionalEditPage from '../pages/profesionales/ProfesionalEditPage'
import ProfesionalHorariosPage from '../pages/profesionales/ProfesionalHorariosPage'
import CitasListPage from '../pages/citas/CitasListPage'
import CitaNewPage from '../pages/citas/CitaNewPage'
import CitaEditPage from '../pages/citas/CitaEditPage'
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
              <Route path="/clientes/nuevo" element={<ClienteNewPage />} />
              <Route path="/clientes/:id" element={<ClienteDetailPage />} />
              <Route path="/clientes/:id/editar" element={<ClienteEditPage />} />
              <Route path="/calendario" element={<CalendarioPage />} />
              <Route path="/profesionales" element={<ProfesionalesListPage />} />
              <Route path="/profesionales/nuevo" element={<RoleRoute allowedRoles={['admin']}><ProfesionalNewPage /></RoleRoute>} />
              <Route path="/profesionales/:id/editar" element={<ProfesionalEditPage />} />
              <Route path="/profesionales/:id/horarios" element={<ProfesionalHorariosPage />} />
              <Route path="/citas" element={<CitasListPage />} />
              <Route path="/citas/nuevo" element={<CitaNewPage />} />
              <Route path="/citas/:id/editar" element={<CitaEditPage />} />
              <Route path="/reportes" element={<RoleRoute allowedRoles={['admin']}><ReportesPage /></RoleRoute>} />
              <Route path="/usuarios" element={<RoleRoute allowedRoles={['admin']}><UsuariosListPage /></RoleRoute>} />
              <Route path="/usuarios/nuevo" element={<RoleRoute allowedRoles={['admin']}><UsuarioNewPage /></RoleRoute>} />
              <Route path="/usuarios/:id/editar" element={<RoleRoute allowedRoles={['admin']}><UsuarioEditPage /></RoleRoute>} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
