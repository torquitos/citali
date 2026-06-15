import { clsx } from 'clsx';

const variantStyles = {
  pendiente: 'bg-accent/10 text-accent',
  confirmada: 'bg-primary/10 text-primary',
  realizada: 'bg-secondary/10 text-secondary',
  cancelada: 'bg-danger/10 text-danger',
  default: 'bg-gray-100 text-text-secondary',
};

export default function Badge({ children, variant, className }) {
  return (
    <span className={clsx(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      variantStyles[variant] || variantStyles.default,
      className
    )}>
      {children}
    </span>
  );
}
