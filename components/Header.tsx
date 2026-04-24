'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun, BookOpen, Zap, Calendar, BarChart2, Home, FlipHorizontal, Lightbulb, GraduationCap } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/cn';

const NAV = [
  { href: '/',            label: 'Inicio',      icon: Home },
  { href: '/lecciones',  label: 'Lecciones',   icon: BookOpen },
  { href: '/problemas',  label: 'Problemas',   icon: Lightbulb },
  { href: '/tests',      label: 'Tests',       icon: GraduationCap },
  { href: '/flashcards', label: 'Flashcards',  icon: FlipHorizontal },
  { href: '/plan',       label: 'Plan 30 días', icon: Calendar },
  { href: '/stats',      label: 'Estadísticas', icon: BarChart2 },
];

export function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useStore();

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-600 to-violet-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-black text-slate-900 dark:text-white tracking-tight">AlgoPath</span>
          <span className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 font-medium">Algorithm Learning</span>
        </Link>

        <nav className="flex items-center gap-1">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                  active
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800',
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden md:block">{label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
}
