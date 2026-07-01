import { Terminal, CircleAlert } from 'lucide-react';

interface ConsoleProps {
  stdout?: string;
  stderr?: string;
  exitCode?: number;
  timedOut?: boolean;
  durationMs?: number;
}

export function Console({ stdout = '', stderr = '', exitCode, timedOut, durationMs }: ConsoleProps) {
  const hasOut = stdout.length > 0;
  const hasErr = stderr.length > 0;
  return (
    <div className="font-mono text-xs">
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border text-muted">
        <Terminal size={14} /> Console
        {durationMs != null && <span className="ml-auto">{durationMs}ms</span>}
        {exitCode != null && (
          <span className={exitCode === 0 ? 'text-success' : 'text-danger'}>exit {exitCode}</span>
        )}
      </div>
      <div className="p-3 space-y-2 max-h-[260px] overflow-auto">
        {!hasOut && !hasErr && (
          <p className="text-muted">No output yet. Press Run to execute your code.</p>
        )}
        {hasOut && <pre className="text-ink whitespace-pre-wrap break-all">{stdout}</pre>}
        {hasErr && (
          <div className="flex gap-2">
            <CircleAlert size={14} className="shrink-0 mt-0.5 text-danger" />
            <pre className="text-danger whitespace-pre-wrap break-all">{stderr}</pre>
          </div>
        )}
        {timedOut && <p className="text-warning">Execution timed out.</p>}
      </div>
    </div>
  );
}
