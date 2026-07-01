import { describe, it, expect } from 'vitest';
import { sumPoints, mergeSolved } from '../src/utils/scoring';
import type { Problem } from '../src/data/types';

const problems: Problem[] = [
  { id: 'p1', slug: 'two-sum', title: 'Two Sum', difficulty: 'easy', description: '', examples: [], testCases: [], starterCode: { javascript: '', python: '', cpp: '' }, constraints: [], topic: '', points: 10, acceptance: 0 },
  { id: 'p2', slug: 'fizz-buzz', title: 'FizzBuzz', difficulty: 'easy', description: '', examples: [], testCases: [], starterCode: { javascript: '', python: '', cpp: '' }, constraints: [], topic: '', points: 10, acceptance: 0 },
  { id: 'p3', slug: 'valid-parentheses', title: 'Valid Parentheses', difficulty: 'medium', description: '', examples: [], testCases: [], starterCode: { javascript: '', python: '', cpp: '' }, constraints: [], topic: '', points: 15, acceptance: 0 },
];

describe('sumPoints', () => {
  it('sums points of all solved problems', () => {
    expect(sumPoints(problems, ['two-sum', 'fizz-buzz'])).toBe(20);
    expect(sumPoints(problems, ['valid-parentheses'])).toBe(15);
    expect(sumPoints(problems, ['two-sum', 'fizz-buzz', 'valid-parentheses'])).toBe(35);
  });

  it('returns 0 when nothing is solved', () => {
    expect(sumPoints(problems, [])).toBe(0);
  });

  it('ignores slugs that do not match any problem', () => {
    expect(sumPoints(problems, ['two-sum', 'nonexistent'])).toBe(10);
  });

  it('handles duplicate solved slugs without double counting', () => {
    expect(sumPoints(problems, ['two-sum', 'two-sum'])).toBe(10);
  });
});

describe('mergeSolved', () => {
  it('adds a new slug to the list', () => {
    expect(mergeSolved([], 'two-sum')).toEqual(['two-sum']);
    expect(mergeSolved(['a'], 'b')).toEqual(['a', 'b']);
  });

  it('does not duplicate an existing slug', () => {
    expect(mergeSolved(['two-sum'], 'two-sum')).toEqual(['two-sum']);
  });

  it('preserves order and appends new slug at the end', () => {
    expect(mergeSolved(['a', 'b'], 'c')).toEqual(['a', 'b', 'c']);
  });

  it('does not mutate the original array reference content', () => {
    const original = ['a'];
    const result = mergeSolved(original, 'b');
    expect(result).not.toBe(original);
    expect(original).toEqual(['a']);
  });
});
