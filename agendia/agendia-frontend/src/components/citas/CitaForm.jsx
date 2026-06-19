import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import SearchInput from '../ui/SearchInput'
import * as profesionalesApi from '../../api/profesionales.api'
import * as clientesApi from '../../api/clientes.api'

export default function CitaForm({ initialData, onSave, loading }) {
  const navigate = useNavigate()
  const [clientes, setClientes] = useState([])
  const [profesionales, setProfesionales] = useState([])
  const [slots, setSlots] = useState([])
  const [loaders, setLoaders] = useState({ clientes: false, profesionales: false, slots: false })
  const [form, setForm] = useState({
    cliente_id: initialData?.cliente_id || initialData?.cliente?.id || '',
    profesional_id: initialData?.profesional_id || initialData?.profesional?.id || '',
    fecha: initialData?.fecha?.split('T')[0] || '',
    hora: initialData?.hora?.substring(0, 5) || '',
    notas: initialData?.notas || '',
  })
  const [busquedaCliente, setBusquedaCliente] = useState('')

  useEffect(() => {
    setLoaders((prev) => ({ ...prev, clientes: true }))
    clientesApi.listarClientes()
      .then((res) => setClientes(Array.isArray(res.data) ? res.data : []))
      .catch(() => setClientes([]))
      .finally(() => setLoaders((prev) => ({ ...prev, clientes: false })))
  }, [])

  useEffect(() => {
    setLoaders((prev) => ({ ...prev, profesionales: true }))
    profesionalesApi.listarProfesionales()
      .then((res) => setProfesionales(Array.isArray(res.data) ? res.data : []))
      .catch(() => setProfesionales([]))
      .finally(() => setLoaders((prev) => ({ ...prev, profesionales: false })))
  }, [])

  const cargarSlots = useCallback(async (profesionalId, fecha) => {
    if (!profesionalId || !fecha) { setSlots([]); return }
    setLoaders((prev) => ({ ...prev, slots: true }))
    try {
      const res = await profesionalesApi.obtenerDisponibilidad(profesionalId, fecha)
      setSlots(Array.isArray(res.data) ? res.data : [])
    } catch { setSlots([]) }
    finally { setLoaders((prev) => ({ ...prev, slots: false })) }
  }, [])

  useEffect(() => {
    if (initialData && form.profesional_id && form.fecha) {
      cargarSlots(form.profesional_id, form.fecha)
    }
  }, [])

  const handleProfesionalChange = (e) => {
    const id = e.target.value
    setForm((prev) => ({ ...prev, profesional_id: id, hora: '' }))
    cargarSlots(id, form.fecha)
  }

  const handleFechaChange = (e) => {
    const fecha = e.target.value
    setForm((prev) => ({ ...prev, fecha, hora: '' }))
    if (form.profesional_id) cargarSlots(form.profesional_id, fecha)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      cliente_id: Number(form.cliente_id),
      profesional_id: Number(form.profesional_id),
      fecha: form.fecha,
      hora: form.hora,
      notas: form.notas,
    })
  }

  const clientesFiltrados = clientes.filter((c) => {
    if (!busquedaCliente) return true
    const q = busquedaCliente.toLowerCase()
    return c.nombre?.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q)
  })

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-text mb-1">Cliente</label>
        <SearchInput
          value={busquedaCliente}
          onChange={setBusquedaCliente}
          onClear={() => setBusquedaCliente('')}
          placeholder="Buscar cliente..."
          className="mb-2"
        />
        <Select
          value={form.cliente_id}
          onChange={(e) => setForm((prev) => ({ ...prev, cliente_id: e.target.value }))}
          placeholder={loaders.clientes ? 'Cargando clientes...' : 'Seleccionar cliente...'}
          options={clientesFiltrados.map((c) => ({ value: c.id, label: c.nombre }))}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text mb-1">Profesional</label>
        <Select
          value={form.profesional_id}
          onChange={handleProfesionalChange}
          placeholder={loaders.profesionales ? 'Cargando profesionales...' : 'Seleccionar profesional...'}
          options={profesionales.map((p) => ({ value: p.id, label: p.nombre }))}
        />
      </div>

      <Input label="Fecha" type="date" value={form.fecha} onChange={handleFechaChange} />

      <div>
        <label className="block text-sm font-medium text-text mb-1">Hora</label>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {loaders.slots ? (
            <span className="col-span-full text-sm text-text-secondary">Cargando horarios...</span>
          ) : slots.length === 0 ? (
            <span className="col-span-full text-sm text-text-secondary">
              {form.profesional_id && form.fecha ? 'No hay horarios disponibles' : 'Selecciona profesional y fecha'}
            </span>
          ) : (
            slots.map((slot) => {
              const time = slot.hora || slot
              const selected = form.hora === time
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, hora: time }))}
                  className={`px-3 py-2 text-sm rounded-lg border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-primary text-white border-primary'
                      : 'bg-surface text-text border-gray-300 hover:border-primary'
                  }`}
                >
                  {time.substring(0, 5)}
                </button>
              )
            })
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text mb-1">Notas</label>
        <textarea
          value={form.notas}
          onChange={(e) => setForm((prev) => ({ ...prev, notas: e.target.value }))}
          rows={3}
          className="w-full rounded-lg border border-gray-300 bg-surface px-3 py-2 text-sm text-text placeholder-text-secondary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Notas adicionales..."
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
          Cancelar
        </Button>
        <Button type="submit" loading={loading} disabled={!form.cliente_id || !form.profesional_id || !form.fecha || !form.hora}>
          Guardar
        </Button>
      </div>
    </form>
  )
}
