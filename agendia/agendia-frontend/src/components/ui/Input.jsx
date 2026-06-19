import { clsx } from 'clsx';

export default function Input({ label, error, icon: Icon, className, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text mb-1">{label}</label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-text-secondary" />
          </div>
        )}
        <input
          className={clsx(
            'w-full rounded-lg border bg-surface px-3 py-2 text-sm text-text placeholder-text-secondary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary',
            Icon && 'pl-10',
            error ? 'border-danger focus:ring-danger' : 'border-gray-300 dark:border-gray-600',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}
