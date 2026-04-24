import { cn } from '@/lib/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg' | 'none';
}

const paddingMap = { sm: 'p-3', md: 'p-5', lg: 'p-6', none: '' };

export function Card({ children, className, padding = 'md' }: CardProps) {
  return (
    <div className={cn('bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm', paddingMap[padding], className)}>
      {children}
    </div>
  );
}
