import type { Problem } from '../data/types';

/** Sum the points of all solved problems. Pure -> unit-tested. */
export function sumPoints(problems: Problem[], solvedSlugs: string[]): number {
  const solved = new Set(solvedSlugs);
  return problems
    .filter((p) => solved.has(p.slug))
    .reduce((acc, p) => acc + p.points, 0);
}

/** Return a new solved-slug array with the given slug added (no duplicates). */
export function mergeSolved(current: string[], slug: string): string[] {
  return current.includes(slug) ? current : [...current, slug];
}
