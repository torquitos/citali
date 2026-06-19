import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formatHora } from '../../utils/formatTime'
import { formatDate } from '../../utils/formatDate'
import { ESTADOS_CITA } from '../../utils/constants'

const estadoLabels = {
  [ESTADOS_CITA.PENDIENTE]: 'Pendiente',
  [ESTADOS_CITA.CONFIRMADA]: 'Confirmada',
  [ESTADOS_CITA.REALIZADA]: 'Realizada',
  [ESTADOS_CITA.CANCELADA]: 'Cancelada',
}

export default function CitaTable({ citas = [], onView, onCancel, onConfirmar, onReprogramar }) {
  if (!citas.length) {
    return (
      <div className="p-8 text-center text-text-secondary text-sm">
        No se encontraron citas
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Hora</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Cliente</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden sm:table-cell">Profesional</th>
            <th className="text-center py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Estado</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden md:table-cell">Servicio / Notas</th>
            <th className="text-right py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {citas.map((cita) => (
            <tr key={cita.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td className="py-3 px-4 whitespace-nowrap">
                <span className="font-medium text-text">{formatHora(cita.hora)}</span>
              </td>
              <td className="py-3 px-4">
                <span className="text-text">{cita.cliente?.nombre || cita.cliente_nombre || '-'}</span>
              </td>
              <td className="py-3 px-4 text-text-secondary hidden sm:table-cell">
                {cita.profesional?.nombre || cita.profesional_nombre || '-'}
              </td>
              <td className="py-3 px-4 text-center">
                <Badge variant={cita.estado}>{estadoLabels[cita.estado] || cita.estado}</Badge>
              </td>
              <td className="py-3 px-4 text-text-secondary hidden md:table-cell max-w-[200px] truncate">
                {cita.notas || '-'}
              </td>
              <td className="py-3 px-4 text-right whitespace-nowrap">
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="sm" onClick={() => onView?.(cita)}>Ver</Button>
                  {cita.estado === ESTADOS_CITA.PENDIENTE && (
                    <Button variant="ghost" size="sm" onClick={() => onReprogramar?.(cita)}>Reprogramar</Button>
                  )}
                  {cita.estado !== ESTADOS_CITA.CANCELADA && cita.estado !== ESTADOS_CITA.REALIZADA && (
                    <Button variant="ghost" size="sm" onClick={() => onCancel?.(cita)}>Cancelar</Button>
                  )}
                  {cita.estado === ESTADOS_CITA.PENDIENTE && (
                    <Button variant="ghost" size="sm" onClick={() => onConfirmar?.(cita)}>Confirmar</Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
