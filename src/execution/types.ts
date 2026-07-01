// Execution layer contracts (architecture section 4).
// The ExecutionEngine interface is the single seam that lets the UI stay
// identical whether code runs in-browser (JS Web Worker) or on a remote
// Spring + Docker + RabbitMQ backend.

export type Language = 'javascript' | 'python' | 'cpp';

export interface ExecutionRequest {
  language: Language;
  code: string;
  stdin?: string;
  timeoutMs?: number;
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  timedOut: boolean;
  durationMs: number;
  memoryKb?: number;
}

export interface TestCase {
  name: string;
  input: string;
  expected: string;
  hidden?: boolean;
}

export interface TestResult {
  name: string;
  passed: boolean;
  expected: string;
  actual: string;
  stdout: string;
  durationMs: number;
}

export interface SubmissionResult {
  passed: boolean;
  totalTests: number;
  passedTests: number;
  results: TestResult[];
  durationMs: number;
}

export interface ExecutionEngine {
  run(req: ExecutionRequest): Promise<ExecutionResult>;
  submit(code: string, language: Language, tests: TestCase[]): Promise<SubmissionResult>;
}

export const LANGUAGE_LABELS: Record<Language, string> = {
  javascript: 'JavaScript',
  python: 'Python',
  cpp: 'C++',
};

export const LANGUAGE_MONACO: Record<Language, string> = {
  javascript: 'javascript',
  python: 'python',
  cpp: 'cpp',
};
