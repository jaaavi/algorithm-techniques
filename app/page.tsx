'use client';

import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { SEMANAS } from '@/data/curriculum';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BookOpen, FlipHorizontal, BarChart2, ChevronRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const { semanas } = useStore();

  const totalItems = SEMANAS.reduce((acc, s) => acc + s.teoria.length + s.problemas.length, 0);
  const doneItems  = SEMANAS.reduce((acc, s) => {
    const sp = semanas[s.id];
    if (!sp) return acc;
    return acc
      + s.teoria.filter((_, i) => sp.teoria?.[i]).length
      + s.problemas.filter((_, i) => sp.problemas?.[i]).length;
  }, 0);
  const globalPct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

  const totalFlashcards = SEMANAS.reduce((acc, s) => acc + s.flashcards.length, 0);
  const knownFlashcards = SEMANAS.reduce((acc, s) => acc + (semanas[s.id]?.flashcards?.known ?? 0), 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Hero */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary-500" />
            Panel de Estudio
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
            10 módulos · {totalItems} elementos · {totalFlashcards} flashcards
          </p>
        </div>
        <Card padding="sm" className="flex items-center gap-4 min-w-[220px]">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">{globalPct}%</div>
            <div className="text-xs text-slate-500">completado</div>
          </div>
          <div className="flex-1">
            <ProgressBar value={globalPct} color={globalPct >= 70 ? 'green' : globalPct >= 40 ? 'orange' : 'blue'} />
            <p className="text-xs text-slate-500 mt-1">{doneItems} / {totalItems} ítems</p>
          </div>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/lecciones" className="group">
          <Card className="flex items-center gap-4 hover:border-primary-400 transition-colors cursor-pointer">
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Lecciones</div>
              <div className="text-xs text-slate-500">10 semanas de teoría</div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 ml-auto group-hover:text-primary-500" />
          </Card>
        </Link>
        <Link href="/flashcards" className="group">
          <Card className="flex items-center gap-4 hover:border-violet-400 transition-colors cursor-pointer">
            <div className="p-3 rounded-xl bg-violet-100 dark:bg-violet-900/30 text-violet-600 group-hover:bg-violet-500 group-hover:text-white transition-colors">
              <FlipHorizontal className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Flashcards</div>
              <div className="text-xs text-slate-500">{knownFlashcards} / {totalFlashcards} aprendidas</div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 ml-auto group-hover:text-violet-500" />
          </Card>
        </Link>
        <Link href="/stats" className="group">
          <Card className="flex items-center gap-4 hover:border-emerald-400 transition-colors cursor-pointer">
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <BarChart2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Estadísticas</div>
              <div className="text-xs text-slate-500">Tu progreso detallado</div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 ml-auto group-hover:text-emerald-500" />
          </Card>
        </Link>
      </div>

      {/* Semanas grid */}
      <div>
        <h2 className="text-lg font-bold mb-4">Las 10 Semanas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SEMANAS.map((s) => {
            const sp = semanas[s.id];
            const tTotal = s.teoria.length + s.problemas.length;
            const tDone  = s.teoria.filter((_, i) => sp?.teoria?.[i]).length
                         + s.problemas.filter((_, i) => sp?.problemas?.[i]).length;
            const pct    = tTotal > 0 ? Math.round((tDone / tTotal) * 100) : 0;
            const fcKnown = sp?.flashcards?.known ?? 0;

            return (
              <Link key={s.id} href={`/lecciones/${s.id}`}>
                <Card className="hover:border-primary-400 transition-all hover:shadow-md cursor-pointer group">
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: s.bg }}
                    >
                      {s.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-0.5">Semana {s.id}</div>
                      <div className="font-bold text-sm truncate">{s.titulo}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{s.sub}</div>
                    </div>
                  </div>

                  <ProgressBar
                    value={pct}
                    color={pct >= 70 ? 'green' : pct >= 40 ? 'orange' : 'blue'}
                    className="mb-2"
                  />

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{tDone}/{tTotal} ítems</span>
                    <div className="flex gap-1">
                      <Badge variant="info">{s.teoria.length} PDFs</Badge>
                      {fcKnown > 0 && <Badge variant="success">{fcKnown} FC ✓</Badge>}
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
