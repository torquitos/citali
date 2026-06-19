import { useState, useEffect } from 'react'
import Button from '../ui/Button'
import { listarProfesionales } from '../../api/profesionales.api'

export default function FiltrosReportes({ onApply, loading, showProfesional = true }) {
  const [desde, setDesde] = useState('')
  const [hasta, setHasta] = useState('')
  const [profesionalId, setProfesionalId] = useState('')
  const [profesionales, setProfesionales] = useState([])

  useEffect(() => {
    if (!showProfesional) return
    listarProfesionales({ limit: 100 }).then((res) => {
      const data = res.data || res || []
      setProfesionales(data)
    }).catch(() => {})
  }, [showProfesional])

  const handleApply = () => {
    const params = { desde, hasta }
    if (profesionalId) params.profesional_id = profesionalId
    onApply(params)
  }

  return (
    <div className="flex flex-wrap items-end gap-4">
      <div>
        <label className="block text-sm font-medium text-text mb-1">Desde</label>
        <input
          type="date"
          value={desde}
          onChange={(e) => setDesde(e.target.value)}
          className="rounded-lg border border-gray-300 bg-surface px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-text mb-1">Hasta</label>
        <input
          type="date"
          value={hasta}
          onChange={(e) => setHasta(e.target.value)}
          className="rounded-lg border border-gray-300 bg-surface px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      {showProfesional && (
        <div>
          <label className="block text-sm font-medium text-text mb-1">Profesional</label>
          <select
            value={profesionalId}
            onChange={(e) => setProfesionalId(e.target.value)}
            className="rounded-lg border border-gray-300 bg-surface px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Todos</option>
            {profesionales.map((p) => (
              <option key={p.id} value={p.id}>{p.nombre}</option>
            ))}
          </select>
        </div>
      )}
      <Button onClick={handleApply} loading={loading}>Aplicar</Button>
    </div>
  )
}
