// JsWorkerEngine: real, in-browser JavaScript execution via a Web Worker.
// A fresh worker is created per run and terminated after it replies (or when
// the timeout fires). This keeps execution isolated and leak-free.
import type {
  ExecutionEngine,
  ExecutionRequest,
  ExecutionResult,
  Language,
  SubmissionResult,
  TestCase,
} from './types';
import { gradeSubmission } from './grader';
// Vite `?worker` import -> default export is a Worker constructor.
import JsWorker from './js.worker.ts?worker';

const DEFAULT_TIMEOUT = 5000;

export class JsWorkerEngine implements ExecutionEngine {
  async run(req: ExecutionRequest): Promise<ExecutionResult> {
    const timeoutMs = req.timeoutMs ?? DEFAULT_TIMEOUT;
    const worker = new JsWorker();
    const start = performance.now();

    return new Promise<ExecutionResult>((resolve) => {
      let settled = false;

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        worker.terminate();
        resolve({
          stdout: '',
          stderr: `Execution timed out after ${timeoutMs}ms`,
          exitCode: 124,
          timedOut: true,
          durationMs: Math.round(performance.now() - start),
        });
      }, timeoutMs);

      worker.onmessage = (e: MessageEvent<ExecutionResult>) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        worker.terminate();
        resolve(e.data);
      };

      worker.onerror = (e: ErrorEvent) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        worker.terminate();
        resolve({
          stdout: '',
          stderr: e.message || 'Worker failed to execute code',
          exitCode: 1,
          timedOut: false,
          durationMs: Math.round(performance.now() - start),
        });
      };

      worker.postMessage({
        code: req.code,
        stdin: req.stdin ?? '',
        timeoutMs,
      });
    });
  }

  async submit(
    code: string,
    language: Language,
    tests: TestCase[],
  ): Promise<SubmissionResult> {
    return gradeSubmission(code, language, tests, this);
  }
}
