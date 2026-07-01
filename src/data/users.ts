import type { LeaderboardEntry, User } from './types';

export const CURRENT_USER: User = {
  id: 'u-you',
  name: 'You',
  email: 'you@codeforge.dev',
  solved: [],
  points: 0,
};

// Sample leaderboard. The current user is merged in at runtime with their
// real solved/points from the submission store.
export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, user: 'nova_byte', avatar: '/avatars/a1.svg', points: 1820, solved: 6 },
  { rank: 2, user: 'quantum_k', avatar: '/avatars/a2.svg', points: 1540, solved: 5 },
  { rank: 3, user: 'raven_codes', avatar: '/avatars/a3.svg', points: 1320, solved: 5 },
  { rank: 4, user: 'bitforge', points: 980, solved: 4 },
  { rank: 5, user: 'loop_master', points: 760, solved: 3 },
  { rank: 6, user: 'sync_wave', points: 540, solved: 3 },
  { rank: 7, user: 'heap_herder', points: 420, solved: 2 },
  { rank: 8, user: 'null_ptr', points: 300, solved: 2 },
  { rank: 9, user: 'cache_money', points: 220, solved: 1 },
  { rank: 10, user: 'trie_hydrated', points: 160, solved: 1 },
];
