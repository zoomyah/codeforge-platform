// MockRemoteEngine: used for Python / C++ when no Spring backend is configured.
// It does NOT execute code. It returns a clear, honest message so the demo
// remains truthful: JavaScript runs live in-browser; other languages need the
// documented backend (see README "Architecture" section).
import type {
  ExecutionEngine,
  ExecutionRequest,
  ExecutionResult,
  Language,
  SubmissionResult,
  TestCase,
} from './types';

export const BACKEND_REQUIRED_MESSAGE =
  'Python / C++ execution requires the Spring + Docker + RabbitMQ backend.\n' +
  'Set VITE_API_BASE to enable real remote execution.\n' +
  'JavaScript runs live in-browser via a Web Worker sandbox.';

export class MockRemoteEngine implements ExecutionEngine {
  async run(_req: ExecutionRequest): Promise<ExecutionResult> {
    return {
      stdout: '',
      stderr: BACKEND_REQUIRED_MESSAGE,
      exitCode: 2, // 2 = "backend unavailable" (non-zero, not a timeout)
      timedOut: false,
      durationMs: 0,
    };
  }

  async submit(
    _code: string,
    _language: Language,
    tests: TestCase[],
  ): Promise<SubmissionResult> {
    const start = Date.now();
    const results = tests.map((t) => ({
      name: t.name,
      passed: false,
      expected: t.expected,
      actual: '',
      stdout: '',
      durationMs: 0,
    }));
    return {
      passed: false,
      totalTests: tests.length,
      passedTests: 0,
      results,
      durationMs: Date.now() - start,
    };
  }
}
