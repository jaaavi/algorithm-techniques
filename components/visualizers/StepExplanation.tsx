'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';

interface Props {
  title:       string;
  description: string;
  code?:       string;
  stepIdx:     number;
  className?:  string;
}

export function StepExplanation({ title, description, code, stepIdx, className }: Props) {
  return (
    <div className={cn('space-y-2', className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={stepIdx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="space-y-2"
        >
          <div className="font-bold text-sm text-slate-800 dark:text-slate-200">{title}</div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
          {code && (
            <pre className="text-xs bg-slate-900 text-emerald-300 rounded-lg px-3 py-2 overflow-x-auto font-mono">
              {code}
            </pre>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
