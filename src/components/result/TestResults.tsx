import { motion } from 'framer-motion';
import type { TestResult } from '../../execution/types';
import { TestCaseCard } from './TestCaseCard';

export function TestResults({ results }: { results: TestResult[] }) {
  return (
    <div className="space-y-2 p-3">
      {results.map((r, i) => (
        <motion.div
          key={r.name + i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: Math.min(i * 0.04, 0.3) }}
        >
          <TestCaseCard result={r} />
        </motion.div>
      ))}
    </div>
  );
}
