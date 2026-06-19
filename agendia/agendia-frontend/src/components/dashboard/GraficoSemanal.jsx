import { useState, useEffect } from 'react'
import { obtenerEstadisticasSemanales } from '../../api/dashboard.api'

const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

export default function GraficoSemanal() {
  const [data, setData] = useState([])

  useEffect(() => {
    obtenerEstadisticasSemanales()
      .then((res) => {
        const items = Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : []
        if (items.length > 0) setData(items)
      })
      .catch(() => {})
  }, [])

  const maxValor = Math.max(...data.map((d) => d.citas || 0), 1)

  return (
    <div className="bg-surface rounded-xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text">Citas semanales</h3>
        <span className="text-xs text-text-secondary">Esta semana</span>
      </div>
      <div className="flex items-end justify-between gap-2 h-32 pt-2">
        {dias.map((dia) => {
          const item = data.find((d) => d.dia === dia) || { citas: 0 }
          const valor = item.citas || 0
          return (
            <div key={dia} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs font-medium text-text-secondary">{valor}</span>
              <div
                className="w-full rounded-t-md transition-all duration-300"
                style={{
                  height: `${(valor / maxValor) * 100}%`,
                  backgroundColor: valor > 0 ? 'var(--color-primary)' : '#E5E7EB',
                  opacity: valor > 0 ? 0.8 + (valor / maxValor) * 0.2 : 0.5,
                }}
              />
              <span className="text-xs text-text-secondary">{dia}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
