import { GitBranch, Flame } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg px-4 py-4 text-xs text-muted flex flex-col sm:flex-row items-center gap-2 justify-between">
      <div className="flex items-center gap-2">
        <Flame size={14} className="text-success" />
        <span>CodeForge — in-browser code execution platform.</span>
      </div>
      <div className="flex items-center gap-3">
        <span>JavaScript runs live via a Web Worker sandbox.</span>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 hover:text-ink transition-colors"
        >
          <GitBranch size={14} /> Source
        </a>
      </div>
    </footer>
  );
}
