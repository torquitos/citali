import { useState, useCallback, useContext } from 'react'
import { clsx } from 'clsx'
import FiltrosReportes from '../../components/reportes/FiltrosReportes'
import TablaReportes from '../../components/reportes/TablaReportes'
import BarChart from '../../components/reportes/BarChart'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'
import { ToastContext } from '../../context/ToastContext'
import { reporteCitasPorFecha, reporteCitasPorProfesional, reporteClientesAtendidos } from '../../api/reportes.api'

const TABS = [
  { key: 'por-fecha', label: 'Por fecha', api: reporteCitasPorFecha, showProfesional: false, columns: [{ key: 'fecha', label: 'Fecha' }, { key: 'cantidad', label: 'Cantidad' }], labelKey: 'fecha', valueKey: 'cantidad' },
  { key: 'por-profesional', label: 'Por profesional', api: reporteCitasPorProfesional, showProfesional: true, columns: [{ key: 'profesional', label: 'Profesional' }, { key: 'cantidad', label: 'Cantidad' }], labelKey: 'profesional', valueKey: 'cantidad' },
  { key: 'clientes-atendidos', label: 'Clientes atendidos', api: reporteClientesAtendidos, showProfesional: false, columns: [{ key: 'fecha', label: 'Fecha' }, { key: 'total', label: 'Total' }], labelKey: 'fecha', valueKey: 'total' },
]

export default function ReportesPage() {
  const { toast } = useContext(ToastContext)
  const [activeTab, setActiveTab] = useState(TABS[0].key)
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  const currentTab = TABS.find((t) => t.key === activeTab)

  const handleApply = useCallback(async (params) => {
    setLoading(true)
    try {
      const res = await currentTab.api(params)
      setData(res.data || res || [])
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al cargar reporte')
      setData([])
    } finally {
      setLoading(false)
    }
  }, [currentTab, toast])

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text">Reportes</h1>
        <p className="text-text-secondary text-sm">Visualiza y analiza tus datos</p>
      </div>

      <div className="flex gap-1 border-b border-gray-200">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); setData([]) }}
            className={clsx(
              'px-4 py-2.5 text-sm font-medium transition-colors',
              activeTab === tab.key
                ? 'text-primary border-b-2 border-primary'
                : 'text-text-secondary hover:text-text'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <FiltrosReportes
        key={activeTab}
        onApply={handleApply}
        loading={loading}
        showProfesional={currentTab.showProfesional}
      />

      {loading ? (
        <div className="flex justify-center py-12"><Spinner /></div>
      ) : data.length > 0 ? (
        <div className="space-y-6">
          <TablaReportes columns={currentTab.columns} data={data} />
          <BarChart data={data} labelKey={currentTab.labelKey} valueKey={currentTab.valueKey} />
        </div>
      ) : (
        <EmptyState title="Sin datos" description="Selecciona un rango de fechas y aplica el filtro" />
      )}
    </div>
  )
}
