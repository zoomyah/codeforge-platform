import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getProblem } from '../data/problems';

interface SubmissionRecord {
  slug: string;
  passed: boolean;
  at: number;
}

interface SubmissionState {
  solved: Record<string, boolean>;
  points: number;
  lastSubmission: SubmissionRecord | null;
  markSolved: (slug: string) => void;
  recordSubmission: (slug: string, passed: boolean) => void;
  reset: () => void;
}

export const useSubmissionStore = create<SubmissionState>()(
  persist(
    (set, get) => ({
      solved: {},
      points: 0,
      lastSubmission: null,
      markSolved: (slug) => {
        const state = get();
        if (state.solved[slug]) {
          set({ lastSubmission: { slug, passed: true, at: Date.now() } });
          return;
        }
        const problem = getProblem(slug);
        const add = problem?.points ?? 0;
        set({
          solved: { ...state.solved, [slug]: true },
          points: state.points + add,
          lastSubmission: { slug, passed: true, at: Date.now() },
        });
      },
      recordSubmission: (slug, passed) => {
        if (passed) {
          get().markSolved(slug);
        } else {
          set({ lastSubmission: { slug, passed: false, at: Date.now() } });
        }
      },
      reset: () => set({ solved: {}, points: 0, lastSubmission: null }),
    }),
    { name: 'codeforge-submissions' },
  ),
);
