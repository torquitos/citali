import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { ToastContext } from '../../context/ToastContext'
import { crearCliente } from '../../api/clientes.api'
import ClienteForm from '../../components/clientes/ClienteForm'

export default function ClienteNewPage() {
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [loading, setLoading] = useState(false)

  const handleSave = async (data) => {
    setLoading(true)
    try {
      await crearCliente(data)
      toast.success('Cliente creado correctamente')
      navigate('/clientes')
    } catch {
      toast.error('Error al crear el cliente')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text">Nuevo cliente</h1>
        <p className="text-text-secondary text-sm">Registra un nuevo cliente en el sistema</p>
      </div>
      <div className="bg-surface rounded-xl shadow-sm border border-gray-100 p-6">
        <ClienteForm onSave={handleSave} loading={loading} />
      </div>
    </div>
  )
}
