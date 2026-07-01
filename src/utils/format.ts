export function formatDuration(ms: number): string {
  if (ms < 1) return '0ms';
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function formatPoints(n: number): string {
  return n.toLocaleString('en-US');
}

export function truncate(s: string, n: number): string {
  return s.length > n ? s.slice(0, n - 1) + '\u2026' : s;
}

export function pct(n: number): string {
  return `${n.toFixed(1)}%`;
}
