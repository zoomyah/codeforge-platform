import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 text-center px-4">
      {icon && <div className="text-muted mb-1">{icon}</div>}
      <p className="text-ink font-medium">{title}</p>
      {description && <p className="text-muted text-sm max-w-sm">{description}</p>}
      {action}
    </div>
  );
}
