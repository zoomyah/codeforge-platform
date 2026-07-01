// Engine factory: picks the right execution engine per language + environment.
//   - JavaScript  -> JsWorkerEngine (in-browser Web Worker sandbox)
//   - Python/C++  -> RemoteEngine if VITE_API_BASE is set, else MockRemoteEngine
import type { ExecutionEngine, Language } from './types';
import { JsWorkerEngine } from './jsWorkerEngine';
import { MockRemoteEngine } from './mockRemoteEngine';
import { RemoteEngine } from './remoteEngine';

const API_BASE = import.meta.env.VITE_API_BASE as string | undefined;

// Single JS engine instance — it spins up a fresh worker per run anyway.
const jsEngine = new JsWorkerEngine();

export function getEngine(language: Language): ExecutionEngine {
  if (language === 'javascript') return jsEngine;
  if (API_BASE) return new RemoteEngine();
  return new MockRemoteEngine();
}

export function hasRemoteBackend(): boolean {
  return Boolean(API_BASE);
}
