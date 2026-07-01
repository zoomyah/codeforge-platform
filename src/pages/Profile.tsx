import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trophy, Zap, ListChecks, Target, ArrowRight, LogIn } from 'lucide-react';
import { PROBLEMS } from '../data/problems';
import { useAuthStore } from '../store/authStore';
import { useSubmissionStore } from '../store/submissionStore';
import { DiffBadge } from '../components/ui/DiffBadge';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { formatPoints } from '../utils/format';

export function Profile() {
  const user = useAuthStore((s) => s.user);
  const solved = useSubmissionStore((s) => s.solved);
  const points = useSubmissionStore((s) => s.points);
  const navigate = useNavigate();

  const solvedProblems = useMemo(
    () =>
      PROBLEMS.filter((p) => solved[p.slug]).sort(
        (a, b) => b.points - a.points,
      ),
    [solved],
  );

  const totalPoints = useMemo(
    () => PROBLEMS.reduce((acc, p) => acc + p.points, 0),
    [],
  );

  if (!user) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        <LogIn size={32} className="text-muted" />
        <p className="text-ink font-medium">You are not logged in</p>
        <p className="text-muted text-sm max-w-sm">
          Log in to track your progress, points, and solved problems.
        </p>
        <Button variant="success" onClick={() => navigate('/login')}>
          <LogIn size={16} /> Login
        </Button>
      </div>
    );
  }

  const stats = [
    { icon: <Zap size={16} />, label: 'Solved', value: `${solvedProblems.length}/${PROBLEMS.length}` },
    { icon: <Target size={16} />, label: 'Points', value: formatPoints(points) },
    {
      icon: <Trophy size={16} />,
      label: 'Progress',
      value: `${totalPoints ? Math.round((points / totalPoints) * 100) : 0}%`,
    },
  ];

  return (
    <div className="flex-1 px-4 py-6 max-w-4xl mx-auto w-full">
      <header className="panel flex items-center gap-4 p-4 mb-6">
        <Avatar name={user.name} src={user.avatar} size={56} />
        <div className="min-w-0">
          <h1 className="font-display text-xl font-bold text-ink truncate">
            {user.name}
          </h1>
          <p className="text-muted text-sm truncate">{user.email}</p>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="panel flex items-center gap-3 px-4 py-3">
            <span className="text-info">{s.icon}</span>
            <div className="min-w-0">
              <div className="text-lg font-display font-bold text-ink leading-none truncate">
                {s.value}
              </div>
              <div className="text-xs text-muted mt-1">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <section>
        <h2 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
          <ListChecks size={18} className="text-success" /> Solved Problems
        </h2>
        {solvedProblems.length === 0 ? (
          <div className="panel py-12 text-center">
            <p className="text-muted text-sm mb-3">
              You haven't solved any problems yet.
            </p>
            <Link
              to="/problems"
              className="text-info hover:underline text-sm inline-flex items-center gap-1"
            >
              Start solving <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {solvedProblems.map((p) => (
              <Link
                key={p.id}
                to={`/problems/${p.slug}`}
                className="panel flex items-center gap-3 px-4 py-3 hover:bg-surface/60 transition-colors group"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-ink font-medium truncate group-hover:text-info transition-colors">
                    {p.title}
                  </div>
                  <div className="text-xs text-muted">{p.topic}</div>
                </div>
                <DiffBadge difficulty={p.difficulty} />
                <span className="text-success text-sm font-mono font-medium">
                  +{p.points}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
