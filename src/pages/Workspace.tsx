import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, FileCode } from 'lucide-react';
import { getProblem } from '../data/problems';
import { getEngine } from '../execution/client';
import type {
  ExecutionResult,
  Language,
  SubmissionResult,
} from '../execution/types';
import { LANGUAGE_LABELS } from '../execution/types';
import { useSubmissionStore } from '../store/submissionStore';
import { ProblemStatement } from '../components/problem/ProblemStatement';
import { Toolbar, type RunStatus } from '../components/editor/Toolbar';
import { CodeEditor } from '../components/editor/CodeEditor';
import { Console } from '../components/result/Console';
import { TestResults } from '../components/result/TestResults';
import { ResultsSummary } from '../components/result/ResultsSummary';
import { Tabs } from '../components/ui/Tabs';

const emptyCode: Record<Language, string> = {
  javascript: '',
  python: '',
  cpp: '',
};

export function Workspace() {
  const { slug } = useParams();
  const problem = slug ? getProblem(slug) : undefined;

  const recordSubmission = useSubmissionStore((s) => s.recordSubmission);

  const [language, setLanguage] = useState<Language>('javascript');
  const [codeByLang, setCodeByLang] = useState<Record<Language, string>>(() => {
    const p = slug ? getProblem(slug) : undefined;
    return {
      javascript: p?.starterCode.javascript ?? '',
      python: p?.starterCode.python ?? '',
      cpp: p?.starterCode.cpp ?? '',
    };
  });
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [exec, setExec] = useState<ExecutionResult | null>(null);
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);
  const [status, setStatus] = useState<RunStatus>('idle');
  const [statusText, setStatusText] = useState('');
  const [bottomTab, setBottomTab] = useState<'console' | 'results'>('console');
  const [flash, setFlash] = useState(false);
  const flashTimer = useRef<number | undefined>(undefined);

  // Reset transient state when the problem changes.
  useEffect(() => {
    if (!problem) return;
    setCodeByLang({
      javascript: problem.starterCode.javascript,
      python: problem.starterCode.python,
      cpp: problem.starterCode.cpp,
    });
    setExec(null);
    setSubmission(null);
    setStatus('idle');
    setStatusText('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problem?.slug]);

  useEffect(() => {
    return () => window.clearTimeout(flashTimer.current);
  }, []);

  const code = codeByLang[language] ?? '';
  const setCode = (v: string) =>
    setCodeByLang((prev) => ({ ...prev, [language]: v }));

  const starterByLang = useMemo(
    () =>
      problem
        ? {
            javascript: problem.starterCode.javascript,
            python: problem.starterCode.python,
            cpp: problem.starterCode.cpp,
          }
        : emptyCode,
    [problem],
  );

  function triggerFlash() {
    setFlash(true);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(false), 1200);
  }

  async function handleRun() {
    if (!problem) return;
    setRunning(true);
    setStatus('running');
    setStatusText('Running…');
    setBottomTab('console');
    try {
      const engine = getEngine(language);
      const stdin = problem.examples[0]?.input ?? '';
      const result = await engine.run({
        language,
        code,
        stdin,
        timeoutMs: 5000,
      });
      setExec(result);
      if (result.timedOut) {
        setStatus('timeout');
        setStatusText('Timed Out');
      } else if (result.exitCode === 0) {
        setStatus('success');
        setStatusText('Finished');
      } else {
        setStatus('error');
        setStatusText(`Exit ${result.exitCode}`);
      }
    } catch {
      setStatus('error');
      setStatusText('Run failed');
    } finally {
      setRunning(false);
    }
  }

  async function handleSubmit() {
    if (!problem) return;
    setSubmitting(true);
    setStatus('running');
    setStatusText('Submitting…');
    setBottomTab('results');
    setSubmission(null);
    try {
      const engine = getEngine(language);
      const sub = await engine.submit(code, language, problem.testCases);
      setSubmission(sub);
      recordSubmission(problem.slug, sub.passed);
      if (sub.passed) {
        setStatus('success');
        setStatusText('Accepted');
        triggerFlash();
      } else {
        setStatus('error');
        setStatusText(`${sub.passedTests}/${sub.totalTests} passed`);
      }
    } catch {
      setStatus('error');
      setStatusText('Submission failed');
    } finally {
      setSubmitting(false);
    }
  }

  function resetToStarter() {
    setCodeByLang((prev) => ({ ...prev, [language]: starterByLang[language] }));
  }

  if (!problem) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        <FileCode size={32} className="text-muted" />
        <p className="text-ink font-medium">Problem not found</p>
        <Link to="/problems" className="text-info hover:underline text-sm">
          ← Back to problems
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 relative">
      {/* Accepted green flash */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed inset-0 z-40"
            style={{
              boxShadow: 'inset 0 0 140px 30px rgba(63,185,80,0.35)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Left: problem description */}
      <aside className="lg:w-[42%] lg:min-w-[360px] border-b lg:border-b-0 lg:border-r border-border flex flex-col min-h-0">
        <div className="flex items-center gap-2 px-4 h-11 border-b border-border shrink-0">
          <Link
            to="/problems"
            className="inline-flex items-center gap-1 text-muted hover:text-ink text-sm transition-colors"
          >
            <ArrowLeft size={16} /> Problems
          </Link>
        </div>
        <div className="overflow-y-auto flex-1">
          <ProblemStatement problem={problem} />
        </div>
      </aside>

      {/* Right: editor + results */}
      <section className="flex-1 flex flex-col min-h-0">
        <Toolbar
          title={problem.title}
          difficulty={problem.difficulty}
          language={language}
          onLanguageChange={setLanguage}
          onRun={handleRun}
          onSubmit={handleSubmit}
          running={running}
          submitting={submitting}
          status={status}
          statusText={statusText}
        />

        <div className="flex-1 min-h-[320px]">
          <CodeEditor
            value={code}
            language={language}
            onChange={setCode}
            onRun={handleRun}
          />
        </div>

        {/* Bottom panel: console / results */}
        <div className="h-[300px] shrink-0 border-t border-border bg-surface/30 flex flex-col">
          <Tabs
            tabs={[
              { key: 'console', label: 'Console' },
              {
                key: 'results',
                label: submission
                  ? `Test Results (${submission.passedTests}/${submission.totalTests})`
                  : 'Test Results',
              },
              {
                key: 'reset',
                label: <span className="text-muted hover:text-ink">Reset code</span>,
              },
            ]}
            active={bottomTab}
            onChange={(k) =>
              k === 'reset'
                ? resetToStarter()
                : setBottomTab(k as 'console' | 'results')
            }
          />
          <div className="flex-1 overflow-auto">
            {bottomTab === 'console' ? (
              <Console
                stdout={exec?.stdout}
                stderr={exec?.stderr}
                exitCode={exec?.exitCode}
                timedOut={exec?.timedOut}
                durationMs={exec?.durationMs}
              />
            ) : submission ? (
              <div>
                <ResultsSummary result={submission} />
                <TestResults results={submission.results} />
              </div>
            ) : (
              <div className="p-4 text-sm text-muted">
                No submission yet. Press{' '}
                <span className="text-submit">Submit</span> to run all test cases
                against your{' '}
                <span className="text-info">{LANGUAGE_LABELS[language]}</span>{' '}
                code.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
