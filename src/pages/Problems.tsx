import { useMemo, useState } from 'react';
import { Search, ListChecks, Zap, Target } from 'lucide-react';
import { PROBLEMS } from '../data/problems';
import { useSubmissionStore } from '../store/submissionStore';
import { ProblemList } from '../components/problem/ProblemList';
import type { Difficulty } from '../data/types';

const DIFFS: (Difficulty | 'all')[] = ['all', 'easy', 'medium', 'hard'];

export function Problems() {
  const solved = useSubmissionStore((s) => s.solved);
  const points = useSubmissionStore((s) => s.points);
  const [query, setQuery] = useState('');
  const [diff, setDiff] = useState<Difficulty | 'all'>('all');

  const solvedCount = useMemo(
    () => Object.values(solved).filter(Boolean).length,
    [solved],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROBLEMS.filter((p) => {
      if (diff !== 'all' && p.difficulty !== diff) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q)
      );
    });
  }, [query, diff]);

  const stats = [
    { icon: <ListChecks size={16} />, label: 'Problems', value: PROBLEMS.length },
    { icon: <Zap size={16} />, label: 'Solved', value: solvedCount },
    { icon: <Target size={16} />, label: 'Points', value: points },
  ];

  return (
    <div className="flex-1 px-4 py-6 max-w-6xl mx-auto w-full">
      <header className="mb-6">
        <h1 className="font-display text-2xl font-bold text-ink">Problem Set</h1>
        <p className="text-muted text-sm mt-1">
          Solve, run, and submit. JavaScript executes live in your browser via a Web
          Worker sandbox.
        </p>
      </header>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className="panel flex items-center gap-3 px-4 py-3"
          >
            <span className="text-info">{s.icon}</span>
            <div>
              <div className="text-lg font-display font-bold text-ink leading-none">
                {s.value}
              </div>
              <div className="text-xs text-muted mt-1">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or topic…"
            className="input w-full pl-9"
            aria-label="Search problems"
          />
        </div>
        <div className="flex items-center gap-1">
          {DIFFS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDiff(d)}
              className={`px-3 py-2 rounded-md text-xs font-medium border transition-colors capitalize ${
                diff === d
                  ? 'border-info/60 bg-info/10 text-ink'
                  : 'border-border bg-transparent text-muted hover:text-ink hover:bg-surface'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel py-12 text-center text-muted text-sm">
          No problems match your filters.
        </div>
      ) : (
        <ProblemList problems={filtered} solved={solved} />
      )}
    </div>
  );
}
