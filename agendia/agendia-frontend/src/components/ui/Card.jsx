import { clsx } from 'clsx';

export default function Card({ children, className, ...props }) {
  return (
    <div className={clsx('bg-surface rounded-xl shadow-sm border border-gray-100 dark:border-gray-700', className)} {...props}>
      {children}
    </div>
  );
}
