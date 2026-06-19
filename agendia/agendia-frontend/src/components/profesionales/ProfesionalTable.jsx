import { PencilIcon, ClockIcon } from '@heroicons/react/24/outline';
import Badge from '../ui/Badge';

export default function ProfesionalTable({ profesionales = [], onEdit, onHorarios, onToggleActivo }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Nombre</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden sm:table-cell">Email</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden md:table-cell">Teléfono</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden lg:table-cell">Especialidades</th>
            <th className="text-center py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Activo</th>
            <th className="text-right py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Acción</th>
          </tr>
        </thead>
        <tbody>
          {profesionales.map((prof) => (
            <tr key={prof.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td className="py-3 px-4">
                <span className="font-medium text-text">{prof.nombre}</span>
              </td>
              <td className="py-3 px-4 text-text-secondary hidden sm:table-cell">{prof.email}</td>
              <td className="py-3 px-4 text-text-secondary hidden md:table-cell">{prof.telefono}</td>
              <td className="py-3 px-4 hidden lg:table-cell">
                <div className="flex flex-wrap gap-1">
                  {(prof.especialidades || []).map((esp) => (
                    <Badge key={esp.id || esp} variant="default">
                      {typeof esp === 'object' ? esp.nombre : esp}
                    </Badge>
                  ))}
                </div>
              </td>
              <td className="py-3 px-4 text-center">
                <Badge variant={prof.activo ? 'realizada' : 'cancelada'}>
                  {prof.activo ? 'Sí' : 'No'}
                </Badge>
              </td>
              <td className="py-3 px-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onEdit(prof)}
                    className="inline-flex items-center gap-1 text-primary hover:text-primary-dark text-sm font-medium transition-colors"
                    title="Editar"
                  >
                    <PencilIcon className="h-4 w-4" />
                    Editar
                  </button>
                  <button
                    onClick={() => onHorarios(prof)}
                    className="inline-flex items-center gap-1 text-secondary hover:text-green-700 text-sm font-medium transition-colors"
                    title="Horarios"
                  >
                    <ClockIcon className="h-4 w-4" />
                    Horarios
                  </button>
                  {onToggleActivo && (
                    <button
                      onClick={() => onToggleActivo(prof)}
                      className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                        prof.activo
                          ? 'text-danger hover:text-red-700'
                          : 'text-secondary hover:text-green-700'
                      }`}
                    >
                      {prof.activo ? 'Desactivar' : 'Activar'}
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
          {profesionales.length === 0 && (
            <tr>
              <td colSpan={6} className="py-12 text-center text-text-secondary">
                No se encontraron profesionales
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
