// Pure grading logic. Compared via stdout normalization. Unit-tested.
import type {
  ExecutionEngine,
  ExecutionResult,
  Language,
  SubmissionResult,
  TestCase,
  TestResult,
} from './types';

/**
 * Normalize program output for comparison:
 *  - unify newlines (\r\n, \r -> \n)
 *  - strip trailing whitespace on each line
 *  - trim leading/trailing blank lines
 */
export function normalizeOutput(s: string): string {
  if (s == null) return '';
  return s
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\s+$/g, ''))
    .join('\n')
    .replace(/^\n+/, '')
    .replace(/\n+$/, '');
}

/** Compare actual program stdout against expected output (whitespace-tolerant). */
export function compareOutput(actual: string, expected: string): boolean {
  return normalizeOutput(actual) === normalizeOutput(expected);
}

/** Grade a single test case from a raw execution result. */
export function gradeTestCase(exec: ExecutionResult, test: TestCase): TestResult {
  const passed =
    exec.exitCode === 0 &&
    !exec.timedOut &&
    compareOutput(exec.stdout, test.expected);
  return {
    name: test.name,
    passed,
    expected: test.expected,
    actual: exec.stdout,
    stdout: exec.stdout,
    durationMs: exec.durationMs,
  };
}

/**
 * Run every test case through the engine and aggregate into a SubmissionResult.
 * A submission is "Accepted" only when ALL cases pass.
 */
export async function gradeSubmission(
  code: string,
  language: Language,
  tests: TestCase[],
  engine: ExecutionEngine,
): Promise<SubmissionResult> {
  const start = Date.now();
  const results: TestResult[] = [];
  for (const test of tests) {
    const exec = await engine.run({
      language,
      code,
      stdin: test.input,
      timeoutMs: 5000,
    });
    results.push(gradeTestCase(exec, test));
  }
  const passedTests = results.filter((r) => r.passed).length;
  const totalTests = tests.length;
  return {
    passed: totalTests > 0 && passedTests === totalTests,
    totalTests,
    passedTests,
    results,
    durationMs: Date.now() - start,
  };
}
