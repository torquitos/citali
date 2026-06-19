import { useState, useEffect } from 'react'
import * as citasApi from '../../api/citas.api'
import Badge from '../ui/Badge'
import { formatHora } from '../../utils/formatTime'

const HORAS = Array.from({ length: 13 }, (_, i) => `${String(i + 8).padStart(2, '0')}:00`)

const estadoLabels = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  realizada: 'Realizada',
  cancelada: 'Cancelada',
}

export default function VistaDia({ fecha }) {
  const [citas, setCitas] = useState([])

  useEffect(() => {
    const fechaStr = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`
    citasApi.listarCitas({ fecha: fechaStr })
      .then((res) => {
        const lista = Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : []
        setCitas(lista)
      })
      .catch(() => setCitas([]))
  }, [fecha])

  const citasPorHora = {}
  citas.forEach((c) => {
    const hora = c.hora?.substring(0, 5) || '00:00'
    if (!citasPorHora[hora]) citasPorHora[hora] = []
    citasPorHora[hora].push(c)
  })

  return (
    <div className="overflow-y-auto max-h-[600px]">
      {HORAS.map((hora) => {
        const citasEnHora = citasPorHora[hora] || []
        return (
          <div key={hora} className="flex border-b border-gray-100 min-h-[48px]">
            <div className="w-16 flex-shrink-0 py-2 text-xs text-text-secondary text-right pr-3 font-medium">
              {hora}
            </div>
            <div className="flex-1 py-1 px-2 space-y-1">
              {citasEnHora.map((cita) => (
                <div key={cita.id} className="bg-primary/5 rounded px-2 py-1.5 text-sm flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-medium text-text truncate">{cita.cliente?.nombre || cita.cliente_nombre}</span>
                    <span className="text-text-secondary text-xs hidden sm:inline truncate">
                      {cita.profesional?.nombre || cita.profesional_nombre}
                    </span>
                  </div>
                  <Badge variant={cita.estado} className="flex-shrink-0">{estadoLabels[cita.estado] || cita.estado}</Badge>
                </div>
              ))}
            </div>
          </div>
        )
      })}
      {citas.length === 0 && (
        <p className="text-center text-text-secondary text-sm py-12">No hay citas para este día</p>
      )}
    </div>
  )
}
