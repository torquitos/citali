import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { ToastContext } from '../../context/ToastContext'
import { obtenerCliente, actualizarCliente } from '../../api/clientes.api'
import ClienteForm from '../../components/clientes/ClienteForm'
import Spinner from '../../components/ui/Spinner'

export default function ClienteEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [cliente, setCliente] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await obtenerCliente(id)
        setCliente(data)
      } catch {
        toast.error('Error al cargar el cliente')
        navigate('/clientes')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const handleSave = async (formData) => {
    setSaving(true)
    try {
      await actualizarCliente(id, formData)
      toast.success('Cliente actualizado correctamente')
      navigate('/clientes')
    } catch {
      toast.error('Error al actualizar el cliente')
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

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text">Editar cliente</h1>
        <p className="text-text-secondary text-sm">Modifica los datos del cliente</p>
      </div>
      <div className="bg-surface rounded-xl shadow-sm border border-gray-100 p-6">
        <ClienteForm initialData={cliente} onSave={handleSave} loading={saving} />
      </div>
    </div>
  )
}
