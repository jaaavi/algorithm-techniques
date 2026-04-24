'use client';

import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { SEMANAS } from '@/data/curriculum';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { ChevronRight, BookOpen } from 'lucide-react';

export default function LeccionesPage() {
  const { semanas } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-primary-500" />
          Lecciones
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          10 semanas de contenido — teoría, código y práctica
        </p>
      </div>

      <div className="space-y-3">
        {SEMANAS.map((s) => {
          const sp = semanas[s.id];
          const secTotal = s.secciones.length;
          const secDone  = s.secciones.filter((sec) => sp?.secciones?.[sec.id]).length;
          const tTotal   = s.teoria.length + s.problemas.length;
          const tDone    = s.teoria.filter((_, i) => sp?.teoria?.[i]).length
                         + s.problemas.filter((_, i) => sp?.problemas?.[i]).length;
          const pct      = tTotal > 0 ? Math.round((tDone / tTotal) * 100) : 0;

          return (
            <Link key={s.id} href={`/lecciones/${s.id}`}>
              <Card className="hover:border-primary-400 transition-all hover:shadow-md cursor-pointer group p-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm"
                    style={{ background: s.bg }}
                  >
                    {s.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Semana {s.id}</span>
                      {secDone === secTotal && secTotal > 0 && (
                        <Badge variant="success">Completada</Badge>
                      )}
                    </div>
                    <div className="font-bold truncate">{s.titulo}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 truncate">{s.sub}</div>
                    <div className="flex items-center gap-3 mt-2">
                      <ProgressBar value={pct} color={pct >= 70 ? 'green' : pct >= 40 ? 'orange' : 'blue'} className="flex-1" />
                      <span className="text-xs text-slate-500 flex-shrink-0">{tDone}/{tTotal}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <div className="flex gap-1">
                      <Badge variant="default">{s.teoria.length} PDFs</Badge>
                      <Badge variant="warning">{s.problemas.length} prob.</Badge>
                    </div>
                    <div className="text-xs text-slate-400">{secDone}/{secTotal} secciones</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-primary-500 transition-colors flex-shrink-0" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
