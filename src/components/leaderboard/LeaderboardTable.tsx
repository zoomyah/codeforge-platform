import { Trophy, Medal } from 'lucide-react';
import type { LeaderboardEntry } from '../../data/types';
import { Avatar } from '../ui/Avatar';

export function LeaderboardTable({ entries }: { entries: LeaderboardEntry[] }) {
  return (
    <div className="panel overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-surface/60 text-muted text-xs uppercase tracking-wide">
          <tr>
            <th className="text-left px-4 py-2 w-16">Rank</th>
            <th className="text-left px-4 py-2">User</th>
            <th className="text-right px-4 py-2 w-28">Solved</th>
            <th className="text-right px-4 py-2 w-32">Points</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e) => (
            <tr
              key={e.user}
              className={`border-t border-border hover:bg-surface/60 transition-colors ${
                e.user === 'You' ? 'bg-info/5' : ''
              }`}
            >
              <td className="px-4 py-2.5">
                {e.rank === 1 ? (
                  <Trophy size={16} className="text-warning" />
                ) : e.rank === 2 ? (
                  <Medal size={16} className="text-muted" />
                ) : e.rank === 3 ? (
                  <Medal size={16} className="text-warning/70" />
                ) : (
                  <span className="text-muted">{e.rank}</span>
                )}
              </td>
              <td className="px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Avatar name={e.user} src={e.avatar} size={24} />
                  <span className={`font-medium ${e.user === 'You' ? 'text-info' : 'text-ink'}`}>
                    {e.user}
                  </span>
                </div>
              </td>
              <td className="px-4 py-2.5 text-right text-muted">{e.solved}</td>
              <td className="px-4 py-2.5 text-right text-ink font-medium">
                {e.points.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
