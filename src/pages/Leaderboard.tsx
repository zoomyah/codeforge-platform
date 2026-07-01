import { useMemo } from 'react';
import { Trophy } from 'lucide-react';
import { LEADERBOARD } from '../data/users';
import { PROBLEMS } from '../data/problems';
import { useAuthStore } from '../store/authStore';
import { useSubmissionStore } from '../store/submissionStore';
import { LeaderboardTable } from '../components/leaderboard/LeaderboardTable';
import type { LeaderboardEntry } from '../data/types';

export function Leaderboard() {
  const user = useAuthStore((s) => s.user);
  const solved = useSubmissionStore((s) => s.solved);
  const points = useSubmissionStore((s) => s.points);

  const solvedCount = useMemo(
    () => Object.values(solved).filter(Boolean).length,
    [solved],
  );

  const entries = useMemo<LeaderboardEntry[]>(() => {
    const base = LEADERBOARD.map((e) => ({ ...e }));
    if (user) {
      base.push({
        rank: 0,
        user: user.name,
        avatar: user.avatar,
        points,
        solved: solvedCount,
      });
    }
    // Sort by points desc, then solved desc, then name asc.
    base.sort((a, b) => b.points - a.points || b.solved - a.solved || a.user.localeCompare(b.user));
    base.forEach((e, i) => (e.rank = i + 1));
    return base;
  }, [user, points, solvedCount]);

  const yourRank = user ? entries.find((e) => e.user === user.name)?.rank : undefined;

  return (
    <div className="flex-1 px-4 py-6 max-w-4xl mx-auto w-full">
      <header className="mb-6 flex items-end justify-between gap-3 flex-wrap">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink flex items-center gap-2">
            <Trophy size={22} className="text-warning" /> Leaderboard
          </h1>
          <p className="text-muted text-sm mt-1">
            Top CodeForge solvers. Solve problems to climb the ranks.
          </p>
        </div>
        {user && yourRank && (
          <div className="panel px-4 py-2 text-sm">
            <span className="text-muted">Your rank: </span>
            <span className="text-info font-display font-bold">#{yourRank}</span>
          </div>
        )}
      </header>

      <LeaderboardTable entries={entries} />

      <p className="text-xs text-muted mt-4">
        {PROBLEMS.length} problems available · rankings update live as you submit.
      </p>
    </div>
  );
}
