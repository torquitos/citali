import SearchInput from '../../components/ui/SearchInput'
import Button from '../../components/ui/Button'
import ClienteTable from '../../components/clientes/ClienteTable'

export default function ClientesListPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Clientes</h1>
          <p className="text-text-secondary text-sm">Gestiona tus clientes registrados</p>
        </div>
        <Button>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo cliente
        </Button>
      </div>

      <div className="bg-surface rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 border-b border-gray-200">
          <SearchInput placeholder="Buscar clientes por nombre, email o teléfono..." className="max-w-md" />
        </div>
        <ClienteTable />
        <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-text-secondary">Mostrando 1-6 de 12</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 text-sm rounded border border-gray-300 text-text-secondary hover:bg-gray-50 cursor-pointer">Anterior</button>
            <button className="px-3 py-1 text-sm rounded bg-primary text-white cursor-pointer">1</button>
            <button className="px-3 py-1 text-sm rounded border border-gray-300 text-text-secondary hover:bg-gray-50 cursor-pointer">2</button>
            <button className="px-3 py-1 text-sm rounded border border-gray-300 text-text-secondary hover:bg-gray-50 cursor-pointer">Siguiente</button>
          </div>
        </div>
      </div>
    </div>
  )
}
