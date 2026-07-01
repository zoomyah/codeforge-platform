// RemoteEngine: real backend execution via the Spring service.
// Active only when VITE_API_BASE is set. POSTs to /api/run and /api/submit
// (the contract documented in the README). Falls back gracefully on errors.
import type {
  ExecutionEngine,
  ExecutionRequest,
  ExecutionResult,
  Language,
  SubmissionResult,
  TestCase,
} from './types';
import { gradeSubmission } from './grader';

const BASE = import.meta.env.VITE_API_BASE as string | undefined;

export class RemoteEngine implements ExecutionEngine {
  async run(req: ExecutionRequest): Promise<ExecutionResult> {
    try {
      const res = await fetch(`${BASE}/api/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: req.language,
          code: req.code,
          stdin: req.stdin ?? '',
          timeoutMs: req.timeoutMs ?? 5000,
        }),
      });
      if (!res.ok) {
        return {
          stdout: '',
          stderr: `Backend error: ${res.status} ${res.statusText}`,
          exitCode: 1,
          timedOut: false,
          durationMs: 0,
        };
      }
      return (await res.json()) as ExecutionResult;
    } catch (err) {
      return {
        stdout: '',
        stderr: `Network error: ${err instanceof Error ? err.message : String(err)}`,
        exitCode: 1,
        timedOut: false,
        durationMs: 0,
      };
    }
  }

  async submit(
    code: string,
    language: Language,
    tests: TestCase[],
  ): Promise<SubmissionResult> {
    return gradeSubmission(code, language, tests, this);
  }
}
