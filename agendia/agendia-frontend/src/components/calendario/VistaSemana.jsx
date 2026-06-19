import { useState, useEffect } from 'react'
import * as citasApi from '../../api/citas.api'
import Badge from '../ui/Badge'
import { formatHora } from '../../utils/formatTime'

const DIAS_CORTO = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

const estadoLabels = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  realizada: 'Realizada',
  cancelada: 'Cancelada',
}

function getSemana(fecha) {
  const inicio = new Date(fecha)
  const dia = inicio.getDay()
  inicio.setDate(inicio.getDate() - ((dia + 6) % 7))
  const dias = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(inicio)
    d.setDate(d.getDate() + i)
    dias.push(d)
  }
  return dias
}

function toStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function VistaSemana({ fecha }) {
  const [citas, setCitas] = useState([])
  const semana = getSemana(fecha)
  const desde = toStr(semana[0])
  const hasta = toStr(semana[6])

  useEffect(() => {
    citasApi.listarCitas({ fecha_desde: desde, fecha_hasta: hasta })
      .then((res) => {
        const lista = Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : []
        setCitas(lista)
      })
      .catch(() => setCitas([]))
  }, [desde, hasta])

  const citasPorDia = {}
  citas.forEach((c) => {
    const key = c.fecha?.substring(0, 10) || ''
    if (!citasPorDia[key]) citasPorDia[key] = []
    citasPorDia[key].push(c)
  })

  const hoy = new Date()

  return (
    <div className="overflow-x-auto">
      <div className="grid grid-cols-7 gap-px bg-gray-200 min-w-[700px] rounded-lg overflow-hidden">
        {semana.map((d) => (
          <div key={toStr(d)} className="bg-surface">
            <div className={`text-center py-2 border-b border-gray-100 ${
              d.toDateString() === hoy.toDateString() ? 'bg-primary/5' : 'bg-gray-50'
            }`}>
              <div className="text-xs text-text-secondary">{DIAS_CORTO[d.getDay()]}</div>
              <div className={`text-lg font-semibold ${
                d.toDateString() === hoy.toDateString() ? 'text-primary' : 'text-text'
              }`}>
                {d.getDate()}
              </div>
            </div>
            <div className="p-1 space-y-1 min-h-[200px]">
              {(citasPorDia[toStr(d)] || []).map((cita) => (
                <div key={cita.id} className="bg-primary/5 rounded px-1.5 py-1 text-xs cursor-pointer hover:bg-primary/10 transition-colors">
                  <div className="font-medium text-primary">{formatHora(cita.hora)}</div>
                  <div className="text-text truncate">{cita.cliente?.nombre || cita.cliente_nombre}</div>
                  <Badge variant={cita.estado} className="mt-0.5 text-[10px]">{estadoLabels[cita.estado] || cita.estado}</Badge>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
