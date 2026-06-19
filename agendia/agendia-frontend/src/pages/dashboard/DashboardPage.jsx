import { useState, useEffect } from 'react'
import StatsCard from '../../components/dashboard/StatsCard'
import CitasDelDia from '../../components/dashboard/CitasDelDia'
import GraficoSemanal from '../../components/dashboard/GraficoSemanal'
import Spinner from '../../components/ui/Spinner'
import { useAuth } from '../../hooks/useAuth'
import { formatDate } from '../../utils/formatDate'
import { obtenerResumen, obtenerCitasHoy } from '../../api/dashboard.api'

export default function DashboardPage() {
  const { usuario } = useAuth()
  const [resumen, setResumen] = useState(null)
  const [citasHoy, setCitasHoy] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resResumen, resCitas] = await Promise.all([
          obtenerResumen(),
          obtenerCitasHoy(),
        ])
        setResumen(resResumen.data?.data || resResumen.data || {})
        setCitasHoy(resCitas.data?.data || resCitas.data || [])
      } catch {
        setResumen({ citasHoy: 0, clientesNuevos: 0, profesionalesActivos: 0, citasPendientes: 0, ocupacionPromedio: 0 })
        setCitasHoy([])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const stats = [
    { icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4', label: 'Citas de hoy', value: resumen?.citasHoy ?? '—', color: 'primary' },
    { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', label: 'Clientes nuevos', value: resumen?.clientesNuevos ?? '—', color: 'secondary' },
    { icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', label: 'Tasa ocupación', value: resumen?.ocupacionPromedio ? `${resumen.ocupacionPromedio}%` : '—', color: 'accent' },
    { icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', label: 'Prof. activos', value: resumen?.profesionalesActivos ?? '—', color: 'purple' },
  ]

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text">¡Buenos días, {usuario?.nombre?.split(' ')[0] || 'Usuario'}!</h1>
        <p className="text-text-secondary text-sm">{formatDate(new Date())}</p>
      </div>

      {loading ? (
        <Spinner className="py-12" />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <StatsCard key={i} {...stat} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CitasDelDia citas={citasHoy} />
            <GraficoSemanal />
          </div>
        </>
      )}
    </div>
  )
}
