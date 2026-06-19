import { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card'
import Spinner from '../../components/ui/Spinner'
import CitaForm from '../../components/citas/CitaForm'
import * as citasApi from '../../api/citas.api'
import { ToastContext } from '../../context/ToastContext'

export default function CitaEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [cita, setCita] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cargarCita = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await citasApi.obtenerCita(id)
        const data = res.data || res
        setCita(data)
      } catch (err) {
        setError(err.response?.data?.message || 'Error al cargar la cita')
      } finally {
        setLoading(false)
      }
    }
    cargarCita()
  }, [id])

  const handleSave = async (data) => {
    setSaving(true)
    setError(null)
    try {
      await citasApi.actualizarCita(id, data)
      toast.success('Cita actualizada correctamente')
      navigate('/citas')
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar cita')
      toast.error(err.response?.data?.message || 'Error al actualizar cita')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error && !cita) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="p-4 rounded-lg bg-danger/10 text-danger text-sm border border-danger/20">
          {error}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Editar cita</h1>
        <p className="text-text-secondary text-sm">Modifica los datos de la cita</p>
      </div>

      <Card className="p-6">
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-danger/10 text-danger text-sm border border-danger/20">
            {error}
          </div>
        )}
        <CitaForm initialData={cita} onSave={handleSave} loading={saving} />
      </Card>
    </div>
  )
}
