import { useState, useEffect, useContext, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'
import Pagination from '../../components/ui/Pagination'
import CitaTable from '../../components/citas/CitaTable'
import ReprogramarModal from '../../components/citas/ReprogramarModal'
import CancelarModal from '../../components/citas/CancelarModal'
import * as citasApi from '../../api/citas.api'
import * as profesionalesApi from '../../api/profesionales.api'
import { ToastContext } from '../../context/ToastContext'

export default function CitasListPage() {
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [citas, setCitas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [profesionales, setProfesionales] = useState([])
  const [filtros, setFiltros] = useState({ fecha: '', profesional_id: '', estado: '' })
  const [citaReprogramar, setCitaReprogramar] = useState(null)
  const [citaCancelar, setCitaCancelar] = useState(null)
  const [actionLoading, setActionLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    profesionalesApi.listarProfesionales()
      .then((res) => setProfesionales(Array.isArray(res.data) ? res.data : []))
      .catch(() => setProfesionales([]))
  }, [])

  const cargarCitas = useCallback(async (pagina) => {
    setLoading(true)
    setError(null)
    try {
      const params = { page: pagina, limit: 10 }
      if (filtros.fecha) params.fecha = filtros.fecha
      if (filtros.profesional_id) params.profesional_id = filtros.profesional_id
      if (filtros.estado) params.estado = filtros.estado
      const res = await citasApi.listarCitas(params)
      const body = res.data || res
      setCitas(Array.isArray(body.data) ? body.data : Array.isArray(body) ? body : [])
      setTotal(body.total || 0)
      setPages(body.pages || body.totalPages || 1)
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar citas')
      setCitas([])
    } finally {
      setLoading(false)
    }
  }, [filtros])

  useEffect(() => {
    setPage(1)
  }, [filtros])

  useEffect(() => {
    cargarCitas(page)
  }, [page, cargarCitas])

  const handleCancelar = async (motivo) => {
    setActionLoading(true)
    try {
      await citasApi.cambiarEstadoCita(citaCancelar.id, 'cancelada', motivo)
      toast.success('Cita cancelada correctamente')
      setCitaCancelar(null)
      cargarCitas(page)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al cancelar cita')
    } finally {
      setActionLoading(false)
    }
  }

  const handleReprogramar = async (data) => {
    setActionLoading(true)
    try {
      await citasApi.actualizarCita(citaReprogramar.id, {
        fecha: data.fecha,
        hora: data.hora,
      })
      toast.success('Cita reprogramada correctamente')
      setCitaReprogramar(null)
      cargarCitas(page)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al reprogramar cita')
    } finally {
      setActionLoading(false)
    }
  }

  const handleConfirmar = async (cita) => {
    try {
      await citasApi.cambiarEstadoCita(cita.id, 'confirmada')
      toast.success('Cita confirmada correctamente')
      cargarCitas(page)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al confirmar cita')
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Citas</h1>
          <p className="text-text-secondary text-sm">Administra las citas agendadas</p>
        </div>
        <Button onClick={() => navigate('/citas/nuevo')}>Nueva cita</Button>
      </div>

      <div className="bg-surface rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 border-b border-gray-200 flex flex-wrap gap-3">
          <input
            type="date"
            value={filtros.fecha}
            onChange={(e) => setFiltros((prev) => ({ ...prev, fecha: e.target.value }))}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-text bg-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Select
            value={filtros.profesional_id}
            onChange={(e) => setFiltros((prev) => ({ ...prev, profesional_id: e.target.value }))}
            placeholder="Todos los profesionales"
            options={profesionales.map((p) => ({ value: p.id, label: p.nombre }))}
            className="w-auto min-w-[200px]"
          />
          <Select
            value={filtros.estado}
            onChange={(e) => setFiltros((prev) => ({ ...prev, estado: e.target.value }))}
            placeholder="Todos los estados"
            options={[
              { value: 'pendiente', label: 'Pendiente' },
              { value: 'confirmada', label: 'Confirmada' },
              { value: 'realizada', label: 'Realizada' },
              { value: 'cancelada', label: 'Cancelada' },
            ]}
            className="w-auto min-w-[180px]"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Spinner size="lg" /></div>
        ) : error ? (
          <div className="p-8 text-center">
            <p className="text-danger text-sm mb-3">{error}</p>
            <Button variant="ghost" onClick={() => cargarCitas(page)}>Reintentar</Button>
          </div>
        ) : citas.length === 0 ? (
          <EmptyState title="No hay citas" description="No se encontraron citas con los filtros aplicados." />
        ) : (
          <CitaTable
            citas={citas}
            onView={(cita) => navigate(`/citas/${cita.id}/editar`)}
            onCancel={setCitaCancelar}
            onConfirmar={handleConfirmar}
            onReprogramar={setCitaReprogramar}
          />
        )}

        <Pagination page={page} pages={pages} total={total} onPageChange={setPage} />
      </div>

      <ReprogramarModal
        isOpen={!!citaReprogramar}
        onClose={() => setCitaReprogramar(null)}
        cita={citaReprogramar}
        onSave={handleReprogramar}
        loading={actionLoading}
      />

      <CancelarModal
        isOpen={!!citaCancelar}
        onClose={() => setCitaCancelar(null)}
        cita={citaCancelar}
        onSave={handleCancelar}
        loading={actionLoading}
      />
    </div>
  )
}
