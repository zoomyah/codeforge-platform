import { Link } from 'react-router-dom';
import { Check, CircleDot } from 'lucide-react';
import type { Problem } from '../../data/types';
import { DiffBadge } from '../ui/DiffBadge';
import { pct } from '../../utils/format';

interface ProblemListProps {
  problems: Problem[];
  solved: Record<string, boolean>;
}

export function ProblemList({ problems, solved }: ProblemListProps) {
  return (
    <div className="panel overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-surface/60 text-muted text-xs uppercase tracking-wide">
          <tr>
            <th className="text-left px-4 py-2 w-16">Status</th>
            <th className="text-left px-4 py-2">Title</th>
            <th className="text-left px-4 py-2 w-44 hidden md:table-cell">Topic</th>
            <th className="text-left px-4 py-2 w-28">Difficulty</th>
            <th className="text-right px-4 py-2 w-28 hidden sm:table-cell">Acceptance</th>
            <th className="text-right px-4 py-2 w-20">Points</th>
          </tr>
        </thead>
        <tbody>
          {problems.map((p, i) => {
            const isSolved = Boolean(solved[p.slug]);
            return (
              <tr
                key={p.id}
                className="border-t border-border hover:bg-surface/60 transition-colors"
              >
                <td className="px-4 py-2.5">
                  {isSolved ? (
                    <Check size={16} className="text-success" />
                  ) : (
                    <CircleDot size={16} className="text-muted" />
                  )}
                </td>
                <td className="px-4 py-2.5">
                  <Link
                    to={`/problems/${p.slug}`}
                    className="text-ink hover:text-info font-medium"
                  >
                    {i + 1}. {p.title}
                  </Link>
                </td>
                <td className="px-4 py-2.5 text-muted text-xs hidden md:table-cell">
                  {p.topic}
                </td>
                <td className="px-4 py-2.5">
                  <DiffBadge difficulty={p.difficulty} />
                </td>
                <td className="px-4 py-2.5 text-right text-muted hidden sm:table-cell">
                  {pct(p.acceptance)}
                </td>
                <td className="px-4 py-2.5 text-right text-ink font-medium">{p.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
