import { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Spinner from '../../components/ui/Spinner'
import { ToastContext } from '../../context/ToastContext'
import { obtenerUsuario, actualizarUsuario } from '../../api/usuarios.api'
import UsuarioForm from '../../components/usuarios/UsuarioForm'

export default function UsuarioEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await obtenerUsuario(id)
        setUser(res.data?.data || res.data || res)
      } catch (err) {
        toast.error(err.response?.data?.message || 'Error al cargar usuario')
        navigate('/usuarios')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const handleSave = async (data) => {
    setSaving(true)
    try {
      await actualizarUsuario(id, data)
      toast.success('Usuario actualizado correctamente')
      navigate('/usuarios')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al actualizar usuario')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="flex justify-center py-12"><Spinner /></div>
  if (!user) return null

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text">Editar usuario</h1>
        <p className="text-text-secondary text-sm">Modifica los datos del usuario</p>
      </div>
      <div className="bg-surface rounded-xl border border-gray-200 shadow-sm p-6">
        <UsuarioForm initialData={user} onSave={handleSave} loading={saving} />
      </div>
    </div>
  )
}
