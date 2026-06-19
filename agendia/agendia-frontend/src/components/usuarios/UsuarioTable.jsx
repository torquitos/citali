import { getRoleLabel, getRoleColor } from '../../utils/roles'

export default function UsuarioTable({ usuarios = [], onEdit, onToggleActivo, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Nombre</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden sm:table-cell">Email</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Rol</th>
            <th className="text-center py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Activo</th>
            <th className="text-right py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {usuarios.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50 transition-colors">
              <td className="py-3 px-4">
                <span className="font-medium text-text">{user.nombre}</span>
              </td>
              <td className="py-3 px-4 text-text-secondary hidden sm:table-cell">{user.email}</td>
              <td className="py-3 px-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(user.rol)}`}>
                  {getRoleLabel(user.rol)}
                </span>
              </td>
              <td className="py-3 px-4 text-center">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.activo ? 'bg-secondary/10 text-secondary' : 'bg-danger/10 text-danger'}`}>
                  {user.activo ? 'Sí' : 'No'}
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button onClick={() => onEdit(user)} className="text-primary hover:text-primary-dark text-sm font-medium cursor-pointer">Editar</button>
                  <button onClick={() => onToggleActivo(user)} className={`text-sm font-medium cursor-pointer ${user.activo ? 'text-danger hover:text-red-700' : 'text-secondary hover:text-secondary-dark'}`}>
                    {user.activo ? 'Desactivar' : 'Activar'}
                  </button>
                  <button onClick={() => onDelete(user)} className="text-danger hover:text-red-700 text-sm font-medium cursor-pointer">Eliminar</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
