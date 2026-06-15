const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
const diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

const eventos = {
  2: { count: 2, ids: [1, 2] },
  8: { count: 1, ids: [3] },
  10: { count: 3, ids: [4, 5, 6] },
  15: { count: 4, ids: [7, 8, 9, 10] },
  22: { count: 1, ids: [11] },
}

function generarDias(mes, anio) {
  const primerDia = new Date(anio, mes, 1)
  const ultimoDia = new Date(anio, mes + 1, 0)
  const inicio = (primerDia.getDay() + 6) % 7
  const dias = []

  for (let i = 0; i < inicio; i++) {
    dias.push(null)
  }
  for (let i = 1; i <= ultimoDia.getDate(); i++) {
    dias.push(i)
  }
  while (dias.length % 7 !== 0) {
    dias.push(null)
  }
  return dias
}

export default function VistaMensual() {
  const hoy = new Date()
  const mes = hoy.getMonth()
  const anio = hoy.getFullYear()
  const dias = generarDias(mes, anio)
  const semanas = []

  for (let i = 0; i < dias.length; i += 7) {
    semanas.push(dias.slice(i, i + 7))
  }

  return (
    <div>
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-text">{meses[mes]} {anio}</h3>
      </div>
      <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
        {diasSemana.map((d) => (
          <div key={d} className="bg-gray-50 px-2 py-2 text-center text-xs font-medium text-text-secondary">
            {d}
          </div>
        ))}
        {semanas.flat().map((dia, i) => {
          if (dia === null) {
            return <div key={`empty-${i}`} className="bg-surface p-2 min-h-[80px]" />
          }
          const evento = eventos[dia]
          const esHoy = dia === hoy.getDate()
          return (
            <div key={dia} className={`bg-surface p-2 min-h-[80px] transition-colors hover:bg-gray-50 ${esHoy ? 'ring-2 ring-primary ring-inset' : ''}`}>
              <span className={`text-sm font-medium ${esHoy ? 'text-primary' : 'text-text'}`}>{dia}</span>
              {evento && (
                <div className="mt-1">
                  <div className="bg-primary/10 text-primary text-xs px-1.5 py-0.5 rounded font-medium text-center">
                    {evento.count} cita{evento.count > 1 ? 's' : ''}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
