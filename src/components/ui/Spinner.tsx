import { LoaderCircle } from 'lucide-react';

export function Spinner({ className = '', size = 16 }: { className?: string; size?: number }) {
  return <LoaderCircle className={`animate-spin ${className}`} size={size} aria-hidden="true" />;
}
