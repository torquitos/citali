import { useState, useEffect } from 'react'
import * as citasApi from '../../api/citas.api'

const diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

function generarDias(mes, anio) {
  const primerDia = new Date(anio, mes, 1)
  const ultimoDia = new Date(anio, mes + 1, 0)
  const inicio = (primerDia.getDay() + 6) % 7
  const dias = []

  for (let i = 0; i < inicio; i++) {
    dias.push(null)
  }
  for (let i = 1; i <= ultimoDia.getDate(); i++) {
    dias.push(i)
  }
  while (dias.length % 7 !== 0) {
    dias.push(null)
  }
  return dias
}

export default function VistaMensual({ mes, anio }) {
  const [eventos, setEventos] = useState({})

  useEffect(() => {
    const desde = `${anio}-${String(mes + 1).padStart(2, '0')}-01`
    const hasta = new Date(anio, mes + 1, 0).toISOString().split('T')[0]

    citasApi.listarCitas({ fecha_desde: desde, fecha_hasta: hasta, limit: 200 })
      .then((res) => {
        const lista = Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : []
        const agrupados = {}
        lista.forEach((cita) => {
          const dia = new Date(cita.fecha).getDate()
          if (!agrupados[dia]) agrupados[dia] = { count: 0, ids: [] }
          agrupados[dia].count++
          agrupados[dia].ids.push(cita.id)
        })
        setEventos(agrupados)
      })
      .catch(() => setEventos({}))
  }, [mes, anio])

  const hoy = new Date()
  const dias = generarDias(mes, anio)
  const semanas = []

  for (let i = 0; i < dias.length; i += 7) {
    semanas.push(dias.slice(i, i + 7))
  }

  return (
    <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
      {diasSemana.map((d) => (
        <div key={d} className="bg-gray-50 px-2 py-2 text-center text-xs font-medium text-text-secondary">
          {d}
        </div>
      ))}
      {semanas.flat().map((dia, i) => {
        if (dia === null) {
          return <div key={`empty-${i}`} className="bg-surface p-2 min-h-[80px]" />
        }
        const evento = eventos[dia]
        const esHoy = dia === hoy.getDate() && mes === hoy.getMonth() && anio === hoy.getFullYear()
        return (
          <div key={dia} className={`bg-surface p-2 min-h-[80px] transition-colors hover:bg-gray-50 ${esHoy ? 'ring-2 ring-primary ring-inset' : ''}`}>
            <span className={`text-sm font-medium ${esHoy ? 'text-primary' : 'text-text'}`}>{dia}</span>
            {evento && (
              <div className="mt-1">
                <div className="bg-primary/10 text-primary text-xs px-1.5 py-0.5 rounded font-medium text-center">
                  {evento.count} cita{evento.count > 1 ? 's' : ''}
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
