import type { ReactNode } from 'react';
import type { Problem } from '../../data/types';
import { Examples } from './Examples';

/** Render inline `code` spans from markdown-ish backticks. */
function renderInline(text: string): ReactNode[] {
  const parts = text.split(/`([^`]+)`/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <code
        key={i}
        className="px-1 py-0.5 rounded bg-bg border border-border text-info text-[0.85em] font-mono"
      >
        {part}
      </code>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function ProblemStatement({ problem }: { problem: Problem }) {
  const paragraphs = problem.description.split(/\n{2,}/);
  return (
    <div className="p-4 space-y-4 text-sm text-ink/90 overflow-y-auto">
      <div className="space-y-3">
        {paragraphs.map((p, i) => (
          <p key={i} className="whitespace-pre-wrap leading-relaxed">
            {renderInline(p)}
          </p>
        ))}
      </div>

      <Examples examples={problem.examples} />

      <div>
        <h3 className="font-display font-semibold text-xs uppercase tracking-wide text-muted mb-2">
          Constraints
        </h3>
        <ul className="space-y-1 list-disc list-inside text-muted text-xs font-mono">
          {problem.constraints.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
