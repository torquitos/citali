const data = [
  { dia: 'Lun', citas: 8 },
  { dia: 'Mar', citas: 12 },
  { dia: 'Mié', citas: 6 },
  { dia: 'Jue', citas: 15 },
  { dia: 'Vie', citas: 10 },
  { dia: 'Sáb', citas: 4 },
  { dia: 'Dom', citas: 0 },
]

const maxValor = Math.max(...data.map((d) => d.citas))

export default function GraficoSemanal() {
  return (
    <div className="bg-surface rounded-xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text">Citas semanales</h3>
        <span className="text-xs text-text-secondary">Esta semana</span>
      </div>
      <div className="flex items-end justify-between gap-2 h-32 pt-2">
        {data.map((item) => (
          <div key={item.dia} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-xs font-medium text-text-secondary">{item.citas}</span>
            <div
              className="w-full rounded-t-md transition-all duration-300"
              style={{
                height: `${(item.citas / maxValor) * 100}%`,
                backgroundColor: item.citas > 0 ? '#4F46E5' : '#E5E7EB',
                opacity: item.citas > 0 ? 0.8 + (item.citas / maxValor) * 0.2 : 0.5,
              }}
            />
            <span className="text-xs text-text-secondary">{item.dia}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
