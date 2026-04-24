'use client';

import { Play, Pause, SkipBack, SkipForward, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import type { StepRunnerControls, Speed } from '@/hooks/useStepRunner';
import { cn } from '@/lib/cn';

const SPEEDS: Speed[] = [0.5, 1, 1.5, 2, 3];

interface Props extends StepRunnerControls {
  className?: string;
}

export function StepControls({ className, ...ctrl }: Props) {
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {/* Progress bar */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 w-6 text-right">{ctrl.stepIdx + 1}</span>
        <div
          className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full cursor-pointer overflow-hidden"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pct  = (e.clientX - rect.left) / rect.width;
            ctrl.goTo(Math.round(pct * (ctrl.totalSteps - 1)));
          }}
        >
          <div
            className="h-full bg-primary-500 rounded-full transition-all duration-200"
            style={{ width: `${((ctrl.stepIdx) / Math.max(1, ctrl.totalSteps - 1)) * 100}%` }}
          />
        </div>
        <span className="text-xs text-slate-400 w-6">{ctrl.totalSteps}</span>
      </div>

      {/* Controls row */}
      <div className="flex items-center justify-center gap-1.5">
        <button
          onClick={ctrl.restart}
          title="Reiniciar"
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        <button
          onClick={ctrl.prev}
          disabled={!ctrl.canPrev}
          title="Paso anterior"
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={ctrl.toggle}
          title={ctrl.isPlaying ? 'Pausar' : 'Reproducir'}
          className="w-9 h-9 rounded-xl bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center transition-colors shadow-sm"
        >
          {ctrl.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>

        <button
          onClick={ctrl.next}
          disabled={!ctrl.canNext}
          title="Siguiente paso"
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          onClick={() => ctrl.goTo(ctrl.totalSteps - 1)}
          title="Último paso"
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <SkipForward className="w-4 h-4" />
        </button>

        {/* Speed selector */}
        <div className="ml-2 flex items-center gap-0.5">
          {SPEEDS.map(s => (
            <button
              key={s}
              onClick={() => ctrl.setSpeed(s)}
              className={cn(
                'px-2 py-0.5 rounded text-xs font-medium transition-colors',
                ctrl.speed === s
                  ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300',
              )}
            >
              {s}×
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
