import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function SearchInput({ value, onChange, placeholder = 'Buscar...', onClear, className }) {
  return (
    <div className={`relative ${className || ''}`}>
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-10 py-2 rounded-lg border border-gray-300 bg-surface text-sm text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
      />
      {value && (
        <button onClick={onClear} className="absolute right-3 top-1/2 -translate-y-1/2">
          <XMarkIcon className="h-4 w-4 text-text-secondary hover:text-text" />
        </button>
      )}
    </div>
  );
}
