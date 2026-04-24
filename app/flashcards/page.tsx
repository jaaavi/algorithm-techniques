'use client';

import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { SEMANAS } from '@/data/curriculum';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { FlipHorizontal, ChevronRight } from 'lucide-react';

export default function FlashcardsPage() {
  const { semanas } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FlipHorizontal className="w-6 h-6 text-violet-500" />
          Flashcards
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Elige una semana para repasar sus flashcards
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SEMANAS.map((s) => {
          const sp      = semanas[s.id];
          const known   = sp?.flashcards?.known ?? 0;
          const unknown = sp?.flashcards?.unknown ?? 0;
          const total   = s.flashcards.length;
          const pct     = total > 0 ? Math.round((known / total) * 100) : 0;
          const studied = sp?.flashcards?.lastStudied;

          return (
            <Link key={s.id} href={`/flashcards/${s.id}`}>
              <Card className="hover:border-violet-400 transition-all hover:shadow-md cursor-pointer group">
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: s.bg }}
                  >
                    {s.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Semana {s.id}</div>
                    <div className="font-bold text-sm truncate">{s.titulo}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-violet-500 transition-colors flex-shrink-0" />
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="default">{total} tarjetas</Badge>
                  {known > 0 && <Badge variant="success">{known} ✓</Badge>}
                  {unknown > 0 && <Badge variant="error">{unknown} ✗</Badge>}
                </div>

                {studied ? (
                  <ProgressBar value={pct} color={pct >= 70 ? 'green' : pct >= 40 ? 'orange' : 'purple'} />
                ) : (
                  <div className="text-xs text-slate-400 italic">Sin estudiar</div>
                )}
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
