import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import SearchInput from '../../components/ui/SearchInput'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'
import Pagination from '../../components/ui/Pagination'
import UsuarioTable from '../../components/usuarios/UsuarioTable'
import { ToastContext } from '../../context/ToastContext'
import { listarUsuarios, toggleActivoUsuario, eliminarUsuario } from '../../api/usuarios.api'
import { usePagination } from '../../hooks/usePagination'

export default function UsuariosListPage() {
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const { page, limit, handlePageChange, reset: resetPage } = usePagination()
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 })

  const fetchUsuarios = async () => {
    setLoading(true)
    try {
      const params = { page, limit }
      if (search.trim()) params.search = search.trim()
      const res = await listarUsuarios(params)
      const data = res.data || res
      setUsuarios(data?.usuarios || data?.data || data || [])
      if (data?.pagination) setPagination(data.pagination)
      else if (res?.pagination) setPagination(res.pagination)
      else if (Array.isArray(data)) {
        setPagination({ page, totalPages: Math.ceil(data.length / limit) || 1, total: data.length })
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al cargar usuarios')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchUsuarios() }, [page, search, limit])

  const handleToggleActivo = async (user) => {
    try {
      await toggleActivoUsuario(user.id)
      toast.success(`Usuario ${user.activo ? 'desactivado' : 'activado'} correctamente`)
      fetchUsuarios()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al cambiar estado')
    }
  }

  const handleDelete = async (user) => {
    if (!window.confirm(`¿Eliminar al usuario "${user.nombre}"?`)) return
    try {
      await eliminarUsuario(user.id)
      toast.success('Usuario eliminado correctamente')
      fetchUsuarios()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al eliminar usuario')
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Usuarios</h1>
          <p className="text-text-secondary text-sm">Gestiona los usuarios del sistema</p>
        </div>
        <Button onClick={() => navigate('/usuarios/nuevo')}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo usuario
        </Button>
      </div>

      <div className="bg-surface rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 border-b border-gray-200">
          <SearchInput
            value={search}
            onChange={(v) => { setSearch(v); resetPage() }}
            placeholder="Buscar usuarios..."
          />
        </div>
        {loading ? (
          <div className="flex justify-center py-12"><Spinner /></div>
        ) : usuarios.length > 0 ? (
          <>
            <UsuarioTable
              usuarios={usuarios}
              onEdit={(user) => navigate(`/usuarios/${user.id}/editar`)}
              onToggleActivo={handleToggleActivo}
              onDelete={handleDelete}
            />
            <Pagination
              page={pagination.page || page}
              pages={pagination.totalPages || 1}
              total={pagination.total || usuarios.length}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <EmptyState title="No hay usuarios" description="Crea el primer usuario para comenzar" actionLabel="Nuevo usuario" onAction={() => navigate('/usuarios/nuevo')} />
        )}
      </div>
    </div>
  )
}
