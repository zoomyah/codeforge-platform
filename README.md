# CodeForge

A browser-based code execution platform — run and solve programming problems
online, LeetCode/Judge0 style. The technical centerpiece is a **real, safe
in-browser JavaScript sandbox** built on a Web Worker, with a swappable
execution-engine interface so Python/C++ can be delegated to a remote backend.

> Built as a portfolio project to demonstrate a complete, end-to-end frontend
> with genuine code execution, thoughtful architecture, and a polished
> "Developer IDE Dark" aesthetic.

## Highlights

- **Live in-browser JavaScript execution** via an isolated Web Worker sandbox
  (`src/execution/js.worker.ts`). User code runs in a worker with no DOM access;
  `console.*` is captured, `readline()`/`print()` are injected, async code is
  supported, and runaway loops are killed by terminating the worker after a
  timeout.
- **Swappable `ExecutionEngine` interface** (`src/execution/types.ts`): JS runs
  locally; Python/C++ use a remote Spring + Docker + RabbitMQ backend when
  `VITE_API_BASE` is set, otherwise a mock engine honestly reports that a
  backend is required.
- **Pure grading layer** (`src/execution/grader.ts`): whitespace-tolerant
  stdout comparison, unit-tested.
- **Monaco editor** with `Ctrl/Cmd+Enter` to run, multi-language starter code,
  and a split problem/editor layout.
- **Persistent state** via Zustand + `persist`: your solved problems and points
  survive refreshes.
- **6 problems** (Two Sum, Reverse String, FizzBuzz, Valid Palindrome, Fibonacci,
  Valid Parentheses) with hidden test cases, plus a live leaderboard and profile.

## Tech Stack

| Layer        | Choice                                   |
| ------------ | ---------------------------------------- |
| Framework    | React 18 + TypeScript 5.6                |
| Build tool   | Vite 5                                   |
| Styling      | Tailwind CSS 3 (GitHub-dark design tokens) |
| Editor       | `@monaco-editor/react`                   |
| State        | Zustand 5 (+ persist middleware)         |
| Routing      | react-router-dom 7                       |
| Animation    | framer-motion 12                         |
| Icons        | lucide-react                             |
| Testing      | Vitest 3                                 |

## Design tokens (mandatory aesthetic)

| Token     | Hex       | Usage                  |
| --------- | --------- | ---------------------- |
| `bg`      | `#0D1117` | Page background        |
| `surface` | `#161B22` | Panels / cards         |
| `border`  | `#30363D` | Dividers               |
| `ink`     | `#E6EDF3` | Primary text           |
| `muted`   | `#8B949E` | Secondary text         |
| `success` | `#3FB950` | Run / accepted         |
| `danger`  | `#F85149` | Wrong answer           |
| `submit`  | `#A371F7` | Submit                 |

Fonts: **JetBrains Mono** (code), **Inter** (UI), **Outfit** (display).

## Getting started

```bash
# Requires Node 20+
npm install
npm run dev      # start the dev server
```

Open the printed URL, pick a problem, and press **Run** (or `Ctrl/Cmd+Enter`)
to execute JavaScript live in your browser. Press **Submit** to grade against
all test cases.

### Other scripts

```bash
npm run build    # type-check (tsc -b) + production build
npm test         # run the Vitest suite
npm run preview  # preview the production build
```

## Architecture

```
src/
├── execution/        # The execution layer (the "wow")
│   ├── types.ts          # ExecutionEngine interface + data contracts
│   ├── js.worker.ts      # Web Worker sandbox (new Function + console capture)
│   ├── jsWorkerEngine.ts # Spins up a fresh worker per run, enforces timeout
│   ├── mockRemoteEngine.ts  # Honest fallback for Python/C++ without backend
│   ├── remoteEngine.ts      # POSTs to the Spring backend when VITE_API_BASE set
│   ├── grader.ts        # Pure grading logic (unit-tested)
│   └── client.ts        # getEngine(language) factory
├── data/             # Problems, users, leaderboard, domain types
├── store/            # Zustand stores (auth + submissions, persisted)
├── components/       # UI, layout, editor, problem, result, leaderboard
├── pages/            # Problems, Workspace, Leaderboard, Profile, Login, Register
├── utils/            # Pure helpers (format, scoring) — unit-tested
└── styles/globals.css
```

### Enabling remote execution (Python / C++)

JavaScript always runs in-browser. To run Python/C++, set `VITE_API_BASE` to a
backend implementing the contract below, then rebuild.

**`POST /api/run`** — single execution
```json
// request
{ "language": "python", "code": "print('hi')", "stdin": "", "timeoutMs": 5000 }
// response
{ "stdout": "hi\n", "stderr": "", "exitCode": 0, "timedOut": false, "durationMs": 42 }
```

**`POST /api/submit`** is not required — the client grades by calling `/api/run`
once per test case and aggregating via `grader.ts`. A reference Spring + Docker +
RabbitMQ backend is out of scope for this frontend repository.

## Testing

Pure logic is unit-tested with Vitest (Node environment):

- `tests/grader.test.ts` — output normalization, comparison, test-case grading,
  and full submission aggregation.
- `tests/scoring.test.ts` — points summation and solved-list merging.

```bash
npm test
```

## License

MIT — see [LICENSE](./LICENSE).
