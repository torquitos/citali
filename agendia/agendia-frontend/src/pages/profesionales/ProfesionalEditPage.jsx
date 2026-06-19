import { useState, useEffect, useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Spinner from '../../components/ui/Spinner'
import ProfesionalForm from '../../components/profesionales/ProfesionalForm'
import { obtenerProfesional, actualizarProfesional } from '../../api/profesionales.api'
import { ToastContext } from '../../context/ToastContext'

export default function ProfesionalEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [profesional, setProfesional] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await obtenerProfesional(id)
        setProfesional(res.data?.data || res.data)
      } catch {
        toast.error('Error al cargar el profesional')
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
      await actualizarProfesional(id, data)
      toast.success('Profesional actualizado exitosamente')
      navigate('/profesionales')
    } catch {
      toast.error('Error al actualizar el profesional')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="flex justify-center py-12"><Spinner size="lg" /></div>

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text">Editar profesional</h1>
        <p className="text-text-secondary text-sm">Modifica los datos del profesional</p>
      </div>
      <ProfesionalForm initialData={profesional} onSave={handleSave} loading={saving} />
    </div>
  )
}
