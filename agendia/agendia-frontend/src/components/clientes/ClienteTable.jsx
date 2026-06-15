const clientesMock = [
  { id: 1, nombre: 'Juan López', email: 'juan@email.com', telefono: '555-0101', citas: 5, ultima: '10/06/2026' },
  { id: 2, nombre: 'María García', email: 'maria@email.com', telefono: '555-0102', citas: 3, ultima: '08/06/2026' },
  { id: 3, nombre: 'Carlos Ruiz', email: 'carlos@email.com', telefono: '555-0103', citas: 8, ultima: '12/06/2026' },
  { id: 4, nombre: 'Ana Torres', email: 'ana@email.com', telefono: '555-0104', citas: 2, ultima: '05/06/2026' },
  { id: 5, nombre: 'Pedro Sánchez', email: 'pedro@email.com', telefono: '555-0105', citas: 6, ultima: '14/06/2026' },
  { id: 6, nombre: 'Laura Díaz', email: 'laura@email.com', telefono: '555-0106', citas: 4, ultima: '11/06/2026' },
]

export default function ClienteTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Nombre</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden sm:table-cell">Email</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden md:table-cell">Teléfono</th>
            <th className="text-center py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Citas</th>
            <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden lg:table-cell">Última cita</th>
            <th className="text-right py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Acción</th>
          </tr>
        </thead>
        <tbody>
          {clientesMock.map((cliente) => (
            <tr key={cliente.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td className="py-3 px-4">
                <span className="font-medium text-text">{cliente.nombre}</span>
              </td>
              <td className="py-3 px-4 text-text-secondary hidden sm:table-cell">{cliente.email}</td>
              <td className="py-3 px-4 text-text-secondary hidden md:table-cell">{cliente.telefono}</td>
              <td className="py-3 px-4 text-center">
                <span className="inline-flex items-center justify-center w-7 h-7 bg-primary/10 text-primary text-xs font-medium rounded-full">{cliente.citas}</span>
              </td>
              <td className="py-3 px-4 text-text-secondary hidden lg:table-cell">{cliente.ultima}</td>
              <td className="py-3 px-4 text-right">
                <button className="text-primary hover:text-primary-dark text-sm font-medium cursor-pointer">Editar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
