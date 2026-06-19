import { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ToastContext } from '../../context/ToastContext'
import { obtenerCliente, obtenerHistorial } from '../../api/clientes.api'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Spinner from '../../components/ui/Spinner'
import { formatDateShort } from '../../utils/formatDate'
import { formatTime } from '../../utils/formatTime'

export default function ClienteDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [cliente, setCliente] = useState(null)
  const [historial, setHistorial] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const [clienteRes, historialRes] = await Promise.all([
          obtenerCliente(id),
          obtenerHistorial(id),
        ])
        setCliente(clienteRes.data?.data || clienteRes.data)
        setHistorial(historialRes.data?.data || historialRes.data || [])
      } catch {
        toast.error('Error al cargar la información del cliente')
        navigate('/clientes')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  if (loading) {
    return <div className="flex justify-center py-12"><Spinner size="lg" /></div>
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">{cliente?.nombre}</h1>
          <p className="text-text-secondary text-sm">Información del cliente</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => navigate('/clientes')}>Volver</Button>
          <Button onClick={() => navigate(`/clientes/${id}/editar`)}>Editar</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-1">Email</p>
          <p className="text-sm text-text">{cliente?.email || '—'}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-1">Teléfono</p>
          <p className="text-sm text-text">{cliente?.telefono || '—'}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-1">Dirección</p>
          <p className="text-sm text-text">{cliente?.direccion || '—'}</p>
        </Card>
      </div>

      {cliente?.notas && (
        <Card className="p-4">
          <p className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-1">Notas</p>
          <p className="text-sm text-text whitespace-pre-wrap">{cliente.notas}</p>
        </Card>
      )}

      <Card>
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-text">Historial de citas</h2>
        </div>
        {historial.length === 0 ? (
          <div className="p-6 text-center text-sm text-text-secondary">
            Este cliente no tiene citas registradas
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Fecha</th>
                  <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Hora</th>
                  <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden sm:table-cell">Profesional</th>
                  <th className="text-center py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Estado</th>
                </tr>
              </thead>
              <tbody>
                {historial.map((cita) => (
                  <tr key={cita.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-text">{formatDateShort(cita.fechaHoraInicio)}</td>
                    <td className="py-3 px-4 text-text">{formatTime(cita.fechaHoraInicio)}</td>
                    <td className="py-3 px-4 text-text-secondary hidden sm:table-cell">{cita.profesional?.nombre || '—'}</td>
                    <td className="py-3 px-4 text-center"><Badge estado={cita.estado} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
