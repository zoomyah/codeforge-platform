// Web Worker: isolated JavaScript sandbox.
//
// Workers have no DOM access, which gives us a natural sandbox. We capture
// console.* into buffers, expose `readline` / `input` / `print` to user code,
// and run it via `new Function` (its own function scope) inside try/catch.
//
// Timeout is enforced EXTERNALLY by JsWorkerEngine via worker.terminate():
// a synchronous infinite loop blocks the worker thread, so an in-worker timer
// could never fire. The engine terminates the worker after timeoutMs and
// resolves with { timedOut: true }.

interface WorkerRequest {
  code: string;
  stdin?: string;
  timeoutMs?: number;
}

interface WorkerResponse {
  stdout: string;
  stderr: string;
  exitCode: number;
  timedOut: boolean;
  durationMs: number;
}

const stringify = (value: unknown): string => {
  if (typeof value === 'string') return value;
  if (value instanceof Error) return value.stack || value.message;
  if (typeof value === 'object' && value !== null) {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
};

const post = (response: WorkerResponse) =>
  (self as unknown as Worker).postMessage(response);

self.onmessage = (e: MessageEvent) => {
  const { code, stdin = '' } = (e.data || {}) as WorkerRequest;
  const start = performance.now();

  let stdout = '';
  let stderr = '';
  let exitCode = 0;

  const origLog = console.log.bind(console);
  const origErr = console.error.bind(console);
  const origWarn = console.warn.bind(console);
  const origInfo = console.info.bind(console);

  console.log = (...args: unknown[]) => {
    stdout += args.map(stringify).join(' ') + '\n';
  };
  console.info = (...args: unknown[]) => {
    stdout += args.map(stringify).join(' ') + '\n';
  };
  console.error = (...args: unknown[]) => {
    stderr += args.map(stringify).join(' ') + '\n';
  };
  console.warn = (...args: unknown[]) => {
    stderr += args.map(stringify).join(' ') + '\n';
  };

  // stdin handling: readline() returns the next line (or null at EOF).
  const lines = stdin.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  let lineIdx = 0;
  const readline = (): string | null =>
    lineIdx < lines.length ? lines[lineIdx++] : null;
  const print = (...args: unknown[]) => {
    stdout += args.map(stringify).join(' ') + '\n';
  };

  const finish = (): WorkerResponse => {
    console.log = origLog;
    console.info = origInfo;
    console.error = origErr;
    console.warn = origWarn;
    return {
      stdout,
      stderr,
      exitCode,
      timedOut: false,
      durationMs: Math.round(performance.now() - start),
    };
  };

  try {
    // eslint-disable-next-line @typescript-eslint/no-implied-eval, no-new-func
    const userFn = new Function('readline', 'input', 'print', code);
    const result = userFn(readline, stdin, print);
    // Support async user code (returned a Promise).
    if (result && typeof (result as Promise<unknown>).then === 'function') {
      (result as Promise<unknown>)
        .then(() => post(finish()))
        .catch((err: unknown) => {
          stderr += stringify(err) + '\n';
          exitCode = 1;
          post(finish());
        });
      return;
    }
  } catch (err) {
    stderr += stringify(err) + '\n';
    exitCode = 1;
  }

  post(finish());
};
