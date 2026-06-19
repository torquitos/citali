import { useState, useEffect, useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Spinner from '../../components/ui/Spinner'
import HorarioForm from '../../components/profesionales/HorarioForm'
import { listarHorarios, actualizarHorarios } from '../../api/horarios.api'
import { ToastContext } from '../../context/ToastContext'

export default function ProfesionalHorariosPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [horarios, setHorarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await listarHorarios(id)
        const data = res.data?.data || res.data || []
        setHorarios(Array.isArray(data) ? data : [])
      } catch {
        toast.error('Error al cargar los horarios')
        navigate('/profesionales')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const handleSave = async (data) => {
    setSaving(true)
    try {
      await actualizarHorarios(id, data)
      toast.success('Horarios actualizados exitosamente')
      navigate('/profesionales')
    } catch {
      toast.error('Error al guardar los horarios')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="flex justify-center py-12"><Spinner size="lg" /></div>

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text">Configurar horarios</h1>
        <p className="text-text-secondary text-sm">Define los horarios de atención del profesional</p>
      </div>
      <HorarioForm horarios={horarios} onSave={handleSave} loading={saving} />
    </div>
  )
}
