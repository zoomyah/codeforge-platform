import type { Example } from '../../data/types';

export function Examples({ examples }: { examples: Example[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-display font-semibold text-xs uppercase tracking-wide text-muted">
        Examples
      </h3>
      {examples.map((ex, i) => (
        <div key={i} className="rounded-md border border-border bg-bg overflow-hidden">
          <div className="px-3 py-1.5 text-xs text-muted border-b border-border bg-surface/40">
            Example {i + 1}
          </div>
          <div className="p-3 space-y-2 font-mono text-xs">
            <div>
              <span className="text-muted">Input: </span>
              <span className="text-ink whitespace-pre-wrap break-all">{ex.input}</span>
            </div>
            <div>
              <span className="text-muted">Output: </span>
              <span className="text-success whitespace-pre-wrap break-all">{ex.output}</span>
            </div>
            {ex.explanation && (
              <div>
                <span className="text-muted">Explanation: </span>
                <span className="text-ink/80 whitespace-pre-wrap">{ex.explanation}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
