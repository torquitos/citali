import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card'
import Spinner from '../../components/ui/Spinner'
import CitaForm from '../../components/citas/CitaForm'
import * as citasApi from '../../api/citas.api'
import { ToastContext } from '../../context/ToastContext'

export default function CitaNewPage() {
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSave = async (data) => {
    setLoading(true)
    setError(null)
    try {
      await citasApi.crearCita(data)
      toast.success('Cita creada correctamente')
      navigate('/citas')
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear cita')
      toast.error(err.response?.data?.message || 'Error al crear cita')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Nueva cita</h1>
        <p className="text-text-secondary text-sm">Registra una nueva cita en el sistema</p>
      </div>

      <Card className="p-6">
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-danger/10 text-danger text-sm border border-danger/20">
            {error}
          </div>
        )}
        <CitaForm onSave={handleSave} loading={loading} />
      </Card>
    </div>
  )
}
