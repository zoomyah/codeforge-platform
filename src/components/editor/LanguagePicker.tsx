import { ChevronDown } from 'lucide-react';
import type { Language } from '../../execution/types';
import { LANGUAGE_LABELS } from '../../execution/types';

interface LanguagePickerProps {
  value: Language;
  onChange: (lang: Language) => void;
}

const LANGS: Language[] = ['javascript', 'python', 'cpp'];

export function LanguagePicker({ value, onChange }: LanguagePickerProps) {
  return (
    <div className="relative inline-flex">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as Language)}
        className="input pr-8 appearance-none cursor-pointer min-w-[120px]"
        aria-label="Programming language"
      >
        {LANGS.map((l) => (
          <option key={l} value={l} className="bg-surface text-ink">
            {LANGUAGE_LABELS[l]}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
      />
    </div>
  );
}
