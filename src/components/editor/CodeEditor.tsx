import Editor, { type OnMount } from '@monaco-editor/react';
import type { Language } from '../../execution/types';
import { LANGUAGE_MONACO } from '../../execution/types';

interface CodeEditorProps {
  value: string;
  language: Language;
  onChange: (value: string) => void;
  onRun?: () => void;
  height?: string;
}

export function CodeEditor({ value, language, onChange, onRun, height = '100%' }: CodeEditorProps) {
  const handleMount: OnMount = (editor, monaco) => {
    // Ctrl/Cmd+Enter triggers Run.
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => onRun?.());
  };

  return (
    <Editor
      height={height}
      language={LANGUAGE_MONACO[language]}
      theme="vs-dark"
      value={value}
      onChange={(v) => onChange(v ?? '')}
      onMount={handleMount}
      loading={<div className="text-muted text-sm p-4">Loading editor…</div>}
      options={{
        fontSize: 14,
        fontFamily: '"JetBrains Mono", ui-monospace, monospace',
        fontLigatures: true,
        minimap: { enabled: false },
        lineNumbers: 'on',
        scrollBeyondLastLine: false,
        smoothScrolling: true,
        cursorBlinking: 'smooth',
        automaticLayout: true,
        tabSize: 2,
        wordWrap: 'on',
        padding: { top: 8, bottom: 8 },
        scrollbar: { verticalScrollbarSize: 8, horizontalScrollbarSize: 8 },
        renderLineHighlight: 'all',
        bracketPairColorization: { enabled: true },
      }}
    />
  );
}
