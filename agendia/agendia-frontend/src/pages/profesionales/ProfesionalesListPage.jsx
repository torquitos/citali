import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchInput from '../../components/ui/SearchInput'
import Button from '../../components/ui/Button'
import Pagination from '../../components/ui/Pagination'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'
import DeleteModal from '../../components/ui/DeleteModal'
import ProfesionalTable from '../../components/profesionales/ProfesionalTable'
import { listarProfesionales, eliminarProfesional } from '../../api/profesionales.api'
import { ToastContext } from '../../context/ToastContext'
import { useAuth } from '../../hooks/useAuth'

export default function ProfesionalesListPage() {
  const navigate = useNavigate()
  const { toast } = useContext(ToastContext)
  const { usuario } = useAuth()
  const [profesionales, setProfesionales] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 400)
    return () => clearTimeout(timer)
  }, [search])

  const fetchProfesionales = async () => {
    setLoading(true)
    try {
      const params = { page, limit: 10 }
      if (debouncedSearch.trim()) params.search = debouncedSearch.trim()
      const res = await listarProfesionales(params)
      const data = res.data?.data || res.data?.items || res.data?.rows || res.data || []
      setProfesionales(Array.isArray(data) ? data : [])
      setTotalPages(res.data?.pages || 1)
      setTotal(res.data?.total || 0)
    } catch {
      toast.error('Error al cargar profesionales')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProfesionales()
  }, [page, debouncedSearch])

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleteLoading(true)
    try {
      await eliminarProfesional(deleteTarget.id)
      toast.success('Profesional eliminado correctamente')
      setDeleteTarget(null)
      fetchProfesionales()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al eliminar profesional')
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Profesionales</h1>
          <p className="text-text-secondary text-sm">Gestiona los profesionales registrados</p>
        </div>
        {usuario?.rol === 'admin' && (
          <Button onClick={() => navigate('/profesionales/nuevo')}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Nuevo profesional
          </Button>
        )}
      </div>

      <div className="bg-surface rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 border-b border-gray-200">
          <SearchInput
            value={search}
            onChange={setSearch}
            onClear={() => { setSearch(''); setDebouncedSearch(''); setPage(1) }}
            placeholder="Buscar por nombre, email o teléfono..."
            className="max-w-md"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Spinner size="lg" /></div>
        ) : profesionales.length === 0 ? (
          <EmptyState
            title="Sin profesionales"
            description={debouncedSearch ? 'No hay resultados para tu búsqueda' : 'Aún no hay profesionales registrados'}
            actionLabel={!debouncedSearch ? 'Nuevo profesional' : undefined}
            onAction={() => navigate('/profesionales/nuevo')}
          />
        ) : (
          <>
            <ProfesionalTable
              profesionales={profesionales}
              onEdit={(prof) => navigate(`/profesionales/${prof.id}/editar`)}
              onHorarios={(prof) => navigate(`/profesionales/${prof.id}/horarios`)}
              onToggleActivo={(prof) => setDeleteTarget(prof)}
            />
            <Pagination page={page} pages={totalPages} total={total} onPageChange={setPage} />
          </>
        )}
      </div>

      <DeleteModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Eliminar profesional"
        description={`¿Estás seguro de eliminar a "${deleteTarget?.nombre}"? Esta acción no se puede deshacer.`}
        loading={deleteLoading}
      />
    </div>
  )
}
