import { describe, it, expect } from 'vitest';
import {
  normalizeOutput,
  compareOutput,
  gradeTestCase,
  gradeSubmission,
} from '../src/execution/grader';
import type { ExecutionEngine, ExecutionResult } from '../src/execution/types';

describe('normalizeOutput', () => {
  it('strips trailing whitespace on each line', () => {
    expect(normalizeOutput('hello   ')).toBe('hello');
    expect(normalizeOutput('a   \nb  ')).toBe('a\nb');
  });

  it('trims leading and trailing blank lines', () => {
    expect(normalizeOutput('\n\nhello\n\n')).toBe('hello');
    expect(normalizeOutput('\na\nb\n\n')).toBe('a\nb');
  });

  it('unifies CRLF and CR newlines to LF', () => {
    expect(normalizeOutput('a\r\nb')).toBe('a\nb');
    expect(normalizeOutput('a\rb')).toBe('a\nb');
  });

  it('returns empty string for null/undefined', () => {
    expect(normalizeOutput(null as unknown as string)).toBe('');
    expect(normalizeOutput(undefined as unknown as string)).toBe('');
  });

  it('preserves internal blank lines', () => {
    expect(normalizeOutput('a\n\nb')).toBe('a\n\nb');
  });
});

describe('compareOutput', () => {
  it('matches identical output', () => {
    expect(compareOutput('hello', 'hello')).toBe(true);
  });

  it('is whitespace-tolerant at the edges', () => {
    expect(compareOutput('hello\n', 'hello')).toBe(true);
    expect(compareOutput('  hello  ', '  hello  ')).toBe(true);
  });

  it('rejects different content', () => {
    expect(compareOutput('true', 'false')).toBe(false);
    expect(compareOutput('1\n2\n3', '1\n2')).toBe(false);
  });

  it('is case-sensitive', () => {
    expect(compareOutput('True', 'true')).toBe(false);
  });
});

describe('gradeTestCase', () => {
  const baseExec: ExecutionResult = {
    stdout: 'olleh',
    stderr: '',
    exitCode: 0,
    timedOut: false,
    durationMs: 12,
  };

  it('passes when stdout matches expected and exitCode is 0', () => {
    const r = gradeTestCase(baseExec, { name: 't1', input: 'hello', expected: 'olleh' });
    expect(r.passed).toBe(true);
    expect(r.name).toBe('t1');
    expect(r.expected).toBe('olleh');
    expect(r.actual).toBe('olleh');
  });

  it('fails when stdout does not match', () => {
    const r = gradeTestCase(baseExec, { name: 't1', input: 'hello', expected: 'world' });
    expect(r.passed).toBe(false);
  });

  it('fails when exitCode is non-zero', () => {
    const r = gradeTestCase(
      { ...baseExec, exitCode: 1, stdout: 'olleh' },
      { name: 't1', input: 'hello', expected: 'olleh' },
    );
    expect(r.passed).toBe(false);
  });

  it('fails when timed out', () => {
    const r = gradeTestCase(
      { ...baseExec, timedOut: true },
      { name: 't1', input: 'hello', expected: 'olleh' },
    );
    expect(r.passed).toBe(false);
  });

  it('passes with whitespace-tolerant comparison', () => {
    const r = gradeTestCase(
      { ...baseExec, stdout: 'olleh\n' },
      { name: 't1', input: 'hello', expected: 'olleh' },
    );
    expect(r.passed).toBe(true);
  });
});

describe('gradeSubmission', () => {
  function makeEngine(results: ExecutionResult[]): ExecutionEngine {
    let i = 0;
    return {
      run: async () => {
        const r = results[i] ?? results[results.length - 1];
        i++;
        return r;
      },
      submit: async () => ({
        passed: false,
        totalTests: 0,
        passedTests: 0,
        results: [],
        durationMs: 0,
      }),
    };
  }

  it('returns Accepted when all tests pass', async () => {
    const ok1: ExecutionResult = {
      stdout: 'olleh', stderr: '', exitCode: 0, timedOut: false, durationMs: 5,
    };
    const ok2: ExecutionResult = {
      stdout: 'hannaH', stderr: '', exitCode: 0, timedOut: false, durationMs: 5,
    };
    const engine = makeEngine([ok1, ok2]);
    const sub = await gradeSubmission('code', 'javascript', [
      { name: 'a', input: 'hello', expected: 'olleh' },
      { name: 'b', input: 'Hannah', expected: 'hannaH' },
    ], engine);
    expect(sub.passed).toBe(true);
    expect(sub.passedTests).toBe(2);
    expect(sub.totalTests).toBe(2);
    expect(sub.results).toHaveLength(2);
  });

  it('returns not accepted when any test fails', async () => {
    const ok: ExecutionResult = {
      stdout: 'olleh', stderr: '', exitCode: 0, timedOut: false, durationMs: 5,
    };
    const bad: ExecutionResult = {
      stdout: 'nope', stderr: '', exitCode: 0, timedOut: false, durationMs: 5,
    };
    const engine = makeEngine([ok, bad]);
    const sub = await gradeSubmission('code', 'javascript', [
      { name: 'a', input: 'hello', expected: 'olleh' },
      { name: 'b', input: 'x', expected: 'olleh' },
    ], engine);
    expect(sub.passed).toBe(false);
    expect(sub.passedTests).toBe(1);
    expect(sub.totalTests).toBe(2);
  });

  it('returns not accepted when there are no tests', async () => {
    const engine = makeEngine([]);
    const sub = await gradeSubmission('code', 'javascript', [], engine);
    expect(sub.passed).toBe(false);
    expect(sub.totalTests).toBe(0);
  });
});
