import { Play, Send, CircleCheck, CircleAlert, LoaderCircle, TriangleAlert } from 'lucide-react';
import type { Language } from '../../execution/types';
import { Button } from '../ui/Button';
import { LanguagePicker } from './LanguagePicker';
import { DiffBadge } from '../ui/DiffBadge';
import type { Difficulty } from '../../data/types';

export type RunStatus = 'idle' | 'running' | 'success' | 'error' | 'timeout';

interface ToolbarProps {
  title: string;
  difficulty: Difficulty;
  language: Language;
  onLanguageChange: (l: Language) => void;
  onRun: () => void;
  onSubmit: () => void;
  running: boolean;
  submitting: boolean;
  status: RunStatus;
  statusText?: string;
}

function StatusPill({ status, text }: { status: RunStatus; text?: string }) {
  if (status === 'running')
    return (
      <span className="inline-flex items-center gap-1 text-info text-xs">
        <LoaderCircle className="animate-spin" size={14} /> {text || 'Running…'}
      </span>
    );
  if (status === 'success')
    return (
      <span className="inline-flex items-center gap-1 text-success text-xs">
        <CircleCheck size={14} /> {text || 'Accepted'}
      </span>
    );
  if (status === 'error')
    return (
      <span className="inline-flex items-center gap-1 text-danger text-xs">
        <CircleAlert size={14} /> {text || 'Wrong Answer'}
      </span>
    );
  if (status === 'timeout')
    return (
      <span className="inline-flex items-center gap-1 text-warning text-xs">
        <TriangleAlert size={14} /> {text || 'Timed Out'}
      </span>
    );
  return null;
}

export function Toolbar({
  title,
  difficulty,
  language,
  onLanguageChange,
  onRun,
  onSubmit,
  running,
  submitting,
  status,
  statusText,
}: ToolbarProps) {
  return (
    <div className="flex items-center gap-3 px-3 py-2 border-b border-border bg-surface/50 flex-wrap">
      <div className="flex items-center gap-2 min-w-0">
        <h2 className="font-display font-semibold text-ink truncate">{title}</h2>
        <DiffBadge difficulty={difficulty} />
      </div>

      <div className="ml-auto flex items-center gap-2 flex-wrap">
        <StatusPill status={status} text={statusText} />
        <LanguagePicker value={language} onChange={onLanguageChange} />
        <Button variant="success" onClick={onRun} loading={running}>
          <Play size={16} /> Run
        </Button>
        <Button variant="submit" onClick={onSubmit} loading={submitting}>
          <Send size={16} /> Submit
        </Button>
      </div>
    </div>
  );
}
