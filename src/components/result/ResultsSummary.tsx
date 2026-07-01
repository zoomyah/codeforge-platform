import { CircleCheck, CircleAlert, Clock } from 'lucide-react';
import type { SubmissionResult } from '../../execution/types';
import { formatDuration } from '../../utils/format';

export function ResultsSummary({ result }: { result: SubmissionResult }) {
  const ok = result.passed;
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 border-b border-border ${
        ok ? 'bg-success/10' : 'bg-danger/10'
      }`}
    >
      {ok ? (
        <CircleCheck className="text-success" size={18} />
      ) : (
        <CircleAlert className="text-danger" size={18} />
      )}
      <span className={`font-medium text-sm ${ok ? 'text-success' : 'text-danger'}`}>
        {ok
          ? `Accepted — ${result.passedTests}/${result.totalTests} passed`
          : `${result.passedTests}/${result.totalTests} test cases passed`}
      </span>
      <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted">
        <Clock size={12} /> {formatDuration(result.durationMs)}
      </span>
    </div>
  );
}
