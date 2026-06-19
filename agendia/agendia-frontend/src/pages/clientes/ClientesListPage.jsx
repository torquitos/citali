import { useState, useEffect, useCallback, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContext } from '../../context/ToastContext'
import { listarClientes, eliminarCliente } from '../../api/clientes.api'
import SearchInput from '../../components/ui/SearchInput'
import Button from '../../components/ui/Button'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'
import Pagination from '../../components/ui/Pagination'
import DeleteModal from '../../components/ui/DeleteModal'

export default function ClientesListPage() {
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 500)
    return () => clearTimeout(timer)
  }, [search])

  const fetchClientes = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await listarClientes({ search: debouncedSearch, page, limit: 10 })
      setClientes(data.data || [])
      setTotal(data.total || 0)
      setPages(data.pages || 1)
    } catch {
      toast.error('Error al cargar los clientes')
    } finally {
      setLoading(false)
    }
  }, [debouncedSearch, page])

  useEffect(() => {
    fetchClientes()
  }, [fetchClientes])

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleteLoading(true)
    try {
      await eliminarCliente(deleteTarget.id)
      toast.success('Cliente eliminado correctamente')
      setDeleteTarget(null)
      fetchClientes()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al eliminar cliente')
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Clientes</h1>
          <p className="text-text-secondary text-sm">Gestiona tus clientes registrados</p>
        </div>
        <Button onClick={() => navigate('/clientes/nuevo')}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo cliente
        </Button>
      </div>

      <div className="bg-surface rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 border-b border-gray-200">
          <SearchInput
            value={search}
            onChange={setSearch}
            onClear={() => setSearch('')}
            placeholder="Buscar clientes por nombre, email o teléfono..."
            className="max-w-md"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : clientes.length === 0 ? (
          <EmptyState
            title="No se encontraron clientes"
            description={debouncedSearch ? 'Intenta con otros términos de búsqueda' : 'Aún no hay clientes registrados'}
            actionLabel={!debouncedSearch ? 'Nuevo cliente' : undefined}
            onAction={!debouncedSearch ? () => navigate('/clientes/nuevo') : undefined}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Nombre</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden sm:table-cell">Email</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider hidden md:table-cell">Teléfono</th>
                    <th className="text-right py-3 px-4 font-medium text-text-secondary text-xs uppercase tracking-wider">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {clientes.map((cliente) => (
                    <tr
                      key={cliente.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/clientes/${cliente.id}`)}
                    >
                      <td className="py-3 px-4">
                        <span className="font-medium text-text">{cliente.nombre}</span>
                      </td>
                      <td className="py-3 px-4 text-text-secondary hidden sm:table-cell">{cliente.email || '—'}</td>
                      <td className="py-3 px-4 text-text-secondary hidden md:table-cell">{cliente.telefono}</td>
                      <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <span className="text-primary hover:text-primary-dark text-sm font-medium cursor-pointer" onClick={() => navigate(`/clientes/${cliente.id}`)}>Ver</span>
                          <span className="text-danger hover:text-red-700 text-sm font-medium cursor-pointer" onClick={() => setDeleteTarget(cliente)}>Eliminar</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={page} pages={pages} total={total} onPageChange={setPage} />
          </>
        )}
      </div>

      <DeleteModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Eliminar cliente"
        description={`¿Estás seguro de eliminar a "${deleteTarget?.nombre}"? Esta acción no se puede deshacer.`}
        loading={deleteLoading}
      />
    </div>
  )
}
