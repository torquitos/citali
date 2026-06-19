import { Link } from 'react-router-dom'
import Badge from '../ui/Badge'
import EmptyState from '../ui/EmptyState'

export default function CitasDelDia({ citas = [] }) {
  return (
    <div className="bg-surface rounded-xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text">Citas del día</h3>
        <Link to="/citas" className="text-xs text-primary font-medium cursor-pointer">Ver todas →</Link>
      </div>
      {citas.length === 0 ? (
        <EmptyState title="Sin citas hoy" description="No hay citas programadas para hoy" />
      ) : (
        <div className="space-y-3">
          {citas.map((cita, i) => (
            <div key={cita.id || i} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
              <span className="text-sm font-medium text-text w-12 flex-shrink-0">
                {new Date(cita.fechaHoraInicio || cita.fecha_hora_inicio).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text truncate">{cita.cliente?.nombre || cita.cliente}</p>
                <p className="text-xs text-text-secondary truncate">{cita.notas || 'Sin notas'}</p>
              </div>
              <Badge estado={cita.estado} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
