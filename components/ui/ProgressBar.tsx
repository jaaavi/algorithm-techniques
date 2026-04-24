import { cn } from '@/lib/cn';

interface ProgressBarProps {
  value: number;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
  className?: string;
}

const colorMap = {
  blue:   'bg-primary-500',
  green:  'bg-emerald-500',
  orange: 'bg-amber-500',
  red:    'bg-red-500',
  purple: 'bg-violet-500',
};

export function ProgressBar({ value, color = 'blue', className }: ProgressBarProps) {
  return (
    <div className={cn('h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-500', colorMap[color])}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
