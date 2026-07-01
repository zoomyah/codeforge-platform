import { Check, X } from 'lucide-react';
import type { TestResult } from '../../execution/types';
import { formatDuration } from '../../utils/format';

export function TestCaseCard({ result }: { result: TestResult }) {
  const passed = result.passed;
  return (
    <div
      className={`rounded-md border p-3 transition-colors ${
        passed ? 'border-success/40 bg-success/5' : 'border-danger/40 bg-danger/5'
      }`}
    >
      <div className="flex items-center gap-2 mb-1">
        {passed ? (
          <Check size={16} className="text-success" />
        ) : (
          <X size={16} className="text-danger" />
        )}
        <span className="text-sm font-medium text-ink">{result.name}</span>
        <span className="ml-auto text-xs text-muted">{formatDuration(result.durationMs)}</span>
      </div>
      {!passed && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono mt-2">
          <div className="min-w-0">
            <div className="text-muted mb-1">Expected</div>
            <pre className="text-success whitespace-pre-wrap break-all">
              {result.expected || '(empty)'}
            </pre>
          </div>
          <div className="min-w-0">
            <div className="text-muted mb-1">Actual</div>
            <pre className="text-danger whitespace-pre-wrap break-all">
              {result.actual || '(empty)'}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
