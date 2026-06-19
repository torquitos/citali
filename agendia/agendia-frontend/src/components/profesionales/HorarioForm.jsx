import { useState, useEffect } from 'react';
import Button from '../ui/Button';
import Card from '../ui/Card';

const DIAS = [
  { key: 'lunes', label: 'Lunes' },
  { key: 'martes', label: 'Martes' },
  { key: 'miercoles', label: 'Miércoles' },
  { key: 'jueves', label: 'Jueves' },
  { key: 'viernes', label: 'Viernes' },
  { key: 'sabado', label: 'Sábado' },
  { key: 'domingo', label: 'Domingo' },
];

function createDefaultHorarios() {
  return DIAS.map((d) => ({
    dia: d.key,
    hora_inicio: '09:00',
    hora_fin: '18:00',
    activo: d.key !== 'domingo',
  }));
}

export default function HorarioForm({ horarios: horariosProp, onSave, loading }) {
  const [horarios, setHorarios] = useState([]);

  useEffect(() => {
    if (horariosProp && horariosProp.length > 0) {
      setHorarios(horariosProp);
    } else {
      setHorarios(createDefaultHorarios());
    }
  }, [horariosProp]);

  const updateHorario = (index, field, value) => {
    setHorarios((prev) =>
      prev.map((h, i) => (i === index ? { ...h, [field]: value } : h))
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(horarios);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3">
        {DIAS.map((dia, index) => {
          const h = horarios[index] || { activo: false, hora_inicio: '09:00', hora_fin: '18:00' };
          return (
            <Card key={dia.key}>
              <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 sm:w-40">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={h.activo}
                      onChange={(e) => updateHorario(index, 'activo', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                  <span className={`text-sm font-medium ${h.activo ? 'text-text' : 'text-text-secondary'}`}>
                    {dia.label}
                  </span>
                </div>
                <div className={`flex items-center gap-3 flex-1 ${!h.activo ? 'opacity-40 pointer-events-none' : ''}`}>
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-text-secondary">Inicio</label>
                    <input
                      type="time"
                      value={h.hora_inicio || '09:00'}
                      onChange={(e) => updateHorario(index, 'hora_inicio', e.target.value)}
                      className="rounded-lg border border-gray-300 bg-surface px-3 py-1.5 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <span className="text-text-secondary">—</span>
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-text-secondary">Fin</label>
                    <input
                      type="time"
                      value={h.hora_fin || '18:00'}
                      onChange={(e) => updateHorario(index, 'hora_fin', e.target.value)}
                      className="rounded-lg border border-gray-300 bg-surface px-3 py-1.5 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      <div className="flex justify-end gap-3">
        <Button type="submit" loading={loading}>Guardar horarios</Button>
      </div>
    </form>
  );
}
