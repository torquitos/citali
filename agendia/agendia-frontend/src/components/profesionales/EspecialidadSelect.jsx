import { clsx } from 'clsx';

export default function EspecialidadSelect({ especialidades = [], selected = [], onChange }) {
  const handleToggle = (id) => {
    const next = selected.includes(id)
      ? selected.filter((sid) => sid !== id)
      : [...selected, id];
    onChange(next);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-text mb-2">Especialidades</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {especialidades.map((esp) => {
          const isChecked = selected.includes(esp.id);
          return (
            <label
              key={esp.id}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg border cursor-pointer transition-colors',
                isChecked
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-gray-200 bg-surface text-text hover:border-gray-300'
              )}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => handleToggle(esp.id)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm font-medium">{esp.nombre}</span>
            </label>
          );
        })}
      </div>
      {especialidades.length === 0 && (
        <p className="text-sm text-text-secondary">No hay especialidades disponibles</p>
      )}
    </div>
  );
}
