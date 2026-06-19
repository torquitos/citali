export default function BarChart({ data = [], labelKey = 'label', valueKey = 'value' }) {
  const valores = data.map((d) => Number(d[valueKey]) || 0)
  const maxValor = Math.max(...valores, 1)

  return (
    <div className="bg-surface rounded-xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-semibold text-text mb-4">Distribución</h3>
      <div className="flex items-end justify-between gap-2 h-32 pt-2">
        {data.map((item, i) => {
          const val = Number(item[valueKey]) || 0
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs font-medium text-text-secondary">{val}</span>
              <div
                className="w-full rounded-t-md transition-all duration-300"
                style={{
                  height: `${(val / maxValor) * 100}%`,
                  backgroundColor: val > 0 ? 'var(--color-primary)' : '#E5E7EB',
                  opacity: val > 0 ? 0.8 + (val / maxValor) * 0.2 : 0.5,
                }}
              />
              <span className="text-xs text-text-secondary text-center truncate w-full">{item[labelKey]}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
