import { clsx } from 'clsx';

export default function Select({ label, error, options = [], placeholder, className, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text mb-1">{label}</label>
      )}
      <select
        className={clsx(
          'w-full rounded-lg border bg-surface px-3 py-2 text-sm text-text transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary',
          error ? 'border-danger focus:ring-danger' : 'border-gray-300 dark:border-gray-600',
          className
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}
