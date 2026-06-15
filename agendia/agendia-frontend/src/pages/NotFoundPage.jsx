import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-xl font-semibold text-text mb-2">Página no encontrada</h2>
        <p className="text-text-secondary mb-6">La página que buscas no existe o ha sido movida.</p>
        <Link to="/dashboard">
          <Button>Volver al inicio</Button>
        </Link>
      </div>
    </div>
  )
}
