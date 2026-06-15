import { InboxIcon } from '@heroicons/react/24/outline';
import Button from './Button';

export default function EmptyState({ icon: Icon = InboxIcon, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <Icon className="h-16 w-16 text-text-secondary mb-4" />
      <h3 className="text-lg font-medium text-text mb-1">{title}</h3>
      {description && <p className="text-sm text-text-secondary mb-4 text-center max-w-sm">{description}</p>}
      {actionLabel && <Button onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}
