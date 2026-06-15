import Badge from '../ui/Badge'

const citasMock = [
  { hora: '09:00', cliente: 'Juan López', servicio: 'Consulta general', estado: 'confirmada' },
  { hora: '10:00', cliente: 'María García', servicio: 'Limpieza dental', estado: 'pendiente' },
  { hora: '11:00', cliente: 'Carlos Ruiz', servicio: 'Revisión', estado: 'cancelada' },
  { hora: '11:30', cliente: 'Ana Torres', servicio: 'Consulta general', estado: 'confirmada' },
  { hora: '14:00', cliente: 'Pedro Sánchez', servicio: 'Tratamiento', estado: 'pendiente' },
  { hora: '15:00', cliente: 'Laura Díaz', servicio: 'Consulta general', estado: 'pendiente' },
]

export default function CitasDelDia() {
  return (
    <div className="bg-surface rounded-xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text">Citas del día</h3>
        <span className="text-xs text-primary font-medium cursor-pointer">Ver todas →</span>
      </div>
      <div className="space-y-3">
        {citasMock.map((cita, i) => (
          <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
            <span className="text-sm font-medium text-text w-12 flex-shrink-0">{cita.hora}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text truncate">{cita.cliente}</p>
              <p className="text-xs text-text-secondary truncate">{cita.servicio}</p>
            </div>
            <Badge estado={cita.estado} />
          </div>
        ))}
      </div>
    </div>
  )
}
