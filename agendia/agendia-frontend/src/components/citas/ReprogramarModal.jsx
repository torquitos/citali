import { useState, useEffect, useCallback } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import * as profesionalesApi from '../../api/profesionales.api'

export default function ReprogramarModal({ isOpen, onClose, cita, onSave, loading }) {
  const [slots, setSlots] = useState([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [form, setForm] = useState({ fecha: '', hora: '' })

  useEffect(() => {
    if (cita) {
      setForm({ fecha: cita.fecha?.split('T')[0] || '', hora: '' })
    }
  }, [cita])

  const cargarSlots = useCallback(async (fecha) => {
    if (!cita?.profesional_id || !fecha) return
    setLoadingSlots(true)
    try {
      const res = await profesionalesApi.obtenerDisponibilidad(cita.profesional_id, fecha)
      const data = res.data || res
      setSlots(Array.isArray(data) ? data : [])
    } catch {
      setSlots([])
    } finally {
      setLoadingSlots(false)
    }
  }, [cita?.profesional_id])

  const handleFechaChange = (e) => {
    const fecha = e.target.value
    setForm({ fecha, hora: '' })
    cargarSlots(fecha)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reprogramar cita">
      <div className="space-y-4">
        <Input label="Nueva fecha" type="date" value={form.fecha} onChange={handleFechaChange} />

        <div>
          <label className="block text-sm font-medium text-text mb-1">Nueva hora</label>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {loadingSlots ? (
              <span className="col-span-full text-sm text-text-secondary">Cargando horarios...</span>
            ) : slots.length === 0 ? (
              <span className="col-span-full text-sm text-text-secondary">
                {form.fecha ? 'No hay horarios disponibles' : 'Selecciona una fecha'}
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

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button onClick={() => onSave({ fecha: form.fecha, hora: form.hora })} disabled={!form.fecha || !form.hora} loading={loading}>
            Guardar
          </Button>
        </div>
      </div>
    </Modal>
  )
}
