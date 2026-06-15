import { useState } from 'react'
import VistaMensual from '../../components/calendario/VistaMensual'

export default function CalendarioPage() {
  const [vista, setVista] = useState('mes')

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Calendario</h1>
          <p className="text-text-secondary text-sm">Visualiza y gestiona tus citas</p>
        </div>
        <div className="flex items-center gap-2 bg-surface border border-gray-200 rounded-lg p-1">
          <button
            onClick={() => setVista('dia')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors cursor-pointer ${vista === 'dia' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text'}`}
          >
            Día
          </button>
          <button
            onClick={() => setVista('semana')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors cursor-pointer ${vista === 'semana' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text'}`}
          >
            Semana
          </button>
          <button
            onClick={() => setVista('mes')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors cursor-pointer ${vista === 'mes' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text'}`}
          >
            Mes
          </button>
        </div>
      </div>

      <div className="bg-surface rounded-xl border border-gray-200 shadow-sm p-4 lg:p-6">
        <div className="flex items-center justify-between mb-4">
          <button className="flex items-center gap-1 text-sm text-text-secondary hover:text-text cursor-pointer">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Anterior
          </button>
          <button className="px-3 py-1 text-sm border border-gray-300 rounded-lg text-text-secondary hover:bg-gray-50 cursor-pointer">
            Hoy
          </button>
          <button className="flex items-center gap-1 text-sm text-text-secondary hover:text-text cursor-pointer">
            Siguiente
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <VistaMensual />
      </div>
    </div>
  )
}
