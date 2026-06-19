import { useState } from 'react'
import VistaMensual from '../../components/calendario/VistaMensual'
import VistaSemana from '../../components/calendario/VistaSemana'
import VistaDia from '../../components/calendario/VistaDia'

const nombreMeses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
const DIAS_CORTO = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

export default function CalendarioPage() {
  const hoy = new Date()
  const [vista, setVista] = useState('mes')
  const [fechaActual, setFechaActual] = useState(hoy)

  const navegar = (dir) => {
    const nueva = new Date(fechaActual)
    if (vista === 'dia') {
      nueva.setDate(nueva.getDate() + dir)
    } else if (vista === 'semana') {
      nueva.setDate(nueva.getDate() + dir * 7)
    } else {
      nueva.setMonth(nueva.getMonth() + dir)
    }
    setFechaActual(nueva)
  }

  const irHoy = () => setFechaActual(new Date())

  const titulo = () => {
    if (vista === 'dia') {
      return `${DIAS_CORTO[fechaActual.getDay()]}, ${fechaActual.getDate()} de ${nombreMeses[fechaActual.getMonth()]} ${fechaActual.getFullYear()}`
    }
    if (vista === 'semana') {
      const lunes = new Date(fechaActual)
      const d = lunes.getDay()
      lunes.setDate(lunes.getDate() - ((d + 6) % 7))
      const domingo = new Date(lunes)
      domingo.setDate(lunes.getDate() + 6)
      const mismoMes = lunes.getMonth() === domingo.getMonth()
      if (mismoMes) {
        return `${nombreMeses[lunes.getMonth()]} ${lunes.getDate()} - ${domingo.getDate()}, ${lunes.getFullYear()}`
      }
      return `${nombreMeses[lunes.getMonth()]} ${lunes.getDate()} - ${nombreMeses[domingo.getMonth()]} ${domingo.getDate()}, ${lunes.getFullYear()}`
    }
    return `${nombreMeses[fechaActual.getMonth()]} ${fechaActual.getFullYear()}`
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Calendario</h1>
          <p className="text-text-secondary text-sm">Visualiza y gestiona tus citas</p>
        </div>
        <div className="flex items-center gap-2 bg-surface border border-gray-200 rounded-lg p-1">
          <button
            onClick={() => { setVista('dia'); setFechaActual(new Date()) }}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors cursor-pointer ${vista === 'dia' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text'}`}
          >
            Día
          </button>
          <button
            onClick={() => { setVista('semana'); setFechaActual(new Date()) }}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors cursor-pointer ${vista === 'semana' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text'}`}
          >
            Semana
          </button>
          <button
            onClick={() => { setVista('mes'); setFechaActual(new Date()) }}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors cursor-pointer ${vista === 'mes' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text'}`}
          >
            Mes
          </button>
        </div>
      </div>

      <div className="bg-surface rounded-xl border border-gray-200 shadow-sm p-4 lg:p-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => navegar(-1)} className="flex items-center gap-1 text-sm text-text-secondary hover:text-text cursor-pointer">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Anterior
          </button>
          <h3 className="text-lg font-semibold text-text">{titulo()}</h3>
          <button onClick={irHoy} className="px-3 py-1 text-sm border border-gray-300 rounded-lg text-text-secondary hover:bg-gray-50 cursor-pointer">
            Hoy
          </button>
          <button onClick={() => navegar(1)} className="flex items-center gap-1 text-sm text-text-secondary hover:text-text cursor-pointer">
            Siguiente
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {vista === 'mes' && <VistaMensual mes={fechaActual.getMonth()} anio={fechaActual.getFullYear()} />}
        {vista === 'semana' && <VistaSemana fecha={fechaActual} />}
        {vista === 'dia' && <VistaDia fecha={fechaActual} />}
      </div>
    </div>
  )
}
