import type { Difficulty } from '../../data/types';
import { Badge } from './Badge';

const styles: Record<Difficulty, string> = {
  easy: 'border-success/40 text-success bg-success/10',
  medium: 'border-warning/40 text-warning bg-warning/10',
  hard: 'border-danger/40 text-danger bg-danger/10',
};

export function DiffBadge({ difficulty }: { difficulty: Difficulty }) {
  const label = difficulty[0].toUpperCase() + difficulty.slice(1);
  return <Badge className={styles[difficulty]}>{label}</Badge>;
}
