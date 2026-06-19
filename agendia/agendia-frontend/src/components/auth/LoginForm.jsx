import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { loginApi } from '../../api/auth.api'

export default function LoginForm() {
  const [email, setEmail] = useState('admin@agendia.com')
  const [password, setPassword] = useState('Admin123!')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Todos los campos son obligatorios')
      return
    }

    setLoading(true)

    try {
      const response = await loginApi(email, password)
      const { token, usuario } = response.data.data
      login(usuario, token)
      navigate('/dashboard')
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al iniciar sesión'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-4">
      <div className="text-center mb-2">
        <h2 className="text-lg font-semibold text-text">Iniciar sesión</h2>
        <p className="text-sm text-text-secondary">Ingresa tus credenciales</p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-text">Correo electrónico</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="user@email.com"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-text">Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="********"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 text-danger text-sm px-3 py-2 rounded-lg">{error}</div>
      )}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Iniciando sesión...
          </span>
        ) : 'Iniciar sesión'}
      </Button>

      <div className="text-center">
        <button type="button" onClick={() => alert('Contacta al administrador para restablecer tu contraseña')} className="text-sm text-primary hover:text-primary-dark cursor-pointer">
          ¿Olvidaste tu contraseña?
        </button>
      </div>

      <div className="text-center text-xs text-text-secondary pt-2 border-t border-gray-100 dark:border-gray-700">
        <p className="mb-1 font-medium">Demo:</p>
        <p>admin@agendia.com / Admin123!</p>
      </div>
    </form>
  )
}
