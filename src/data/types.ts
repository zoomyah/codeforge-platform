import type { Language, TestCase } from '../execution/types';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface Problem {
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  examples: Example[];
  testCases: TestCase[];
  starterCode: Record<Language, string>;
  constraints: string[];
  topic: string;
  points: number;
  acceptance: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  solved: string[];
  points: number;
}

export interface LeaderboardEntry {
  rank: number;
  user: string;
  avatar?: string;
  points: number;
  solved: number;
}
