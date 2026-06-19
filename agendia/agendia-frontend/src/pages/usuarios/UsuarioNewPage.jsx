import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContext } from '../../context/ToastContext'
import { crearUsuario } from '../../api/usuarios.api'
import UsuarioForm from '../../components/usuarios/UsuarioForm'

export default function UsuarioNewPage() {
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [saving, setSaving] = useState(false)

  const handleSave = async (data) => {
    setSaving(true)
    try {
      await crearUsuario(data)
      toast.success('Usuario creado correctamente')
      navigate('/usuarios')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al crear usuario')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text">Nuevo usuario</h1>
        <p className="text-text-secondary text-sm">Completa los datos para crear un nuevo usuario</p>
      </div>
      <div className="bg-surface rounded-xl border border-gray-200 shadow-sm p-6">
        <UsuarioForm onSave={handleSave} loading={saving} />
      </div>
    </div>
  )
}
