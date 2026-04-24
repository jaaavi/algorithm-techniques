'use client';

import { useStore } from '@/store/useStore';
import { SEMANAS } from '@/data/curriculum';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { BarChart2, BookOpen, FlipHorizontal, CheckCircle, RotateCcw } from 'lucide-react';

export default function StatsPage() {
  const { semanas, resetAll } = useStore();

  const totalTeoria    = SEMANAS.reduce((a, s) => a + s.teoria.length, 0);
  const totalProblemas = SEMANAS.reduce((a, s) => a + s.problemas.length, 0);
  const totalSecciones = SEMANAS.reduce((a, s) => a + s.secciones.length + 1, 0); // +1 for practica
  const totalFC        = SEMANAS.reduce((a, s) => a + s.flashcards.length, 0);

  const doneTeoria    = SEMANAS.reduce((a, s) => a + s.teoria.filter((_, i) => semanas[s.id]?.teoria?.[i]).length, 0);
  const doneProblemas = SEMANAS.reduce((a, s) => a + s.problemas.filter((_, i) => semanas[s.id]?.problemas?.[i]).length, 0);
  const doneSecciones = SEMANAS.reduce((a, s) => {
    const sp = semanas[s.id];
    if (!sp) return a;
    return a + [...s.secciones.map((sec) => sec.id), 'practica'].filter((id) => sp.secciones?.[id]).length;
  }, 0);
  const knownFC       = SEMANAS.reduce((a, s) => a + (semanas[s.id]?.flashcards?.known ?? 0), 0);

  const pctTeoria    = totalTeoria    > 0 ? Math.round((doneTeoria    / totalTeoria)    * 100) : 0;
  const pctProblemas = totalProblemas > 0 ? Math.round((doneProblemas / totalProblemas) * 100) : 0;
  const pctSecciones = totalSecciones > 0 ? Math.round((doneSecciones / totalSecciones) * 100) : 0;
  const pctFC        = totalFC        > 0 ? Math.round((knownFC       / totalFC)        * 100) : 0;

  const handleReset = () => {
    if (confirm('¿Seguro que quieres resetear todo el progreso? Esta acción no se puede deshacer.')) {
      resetAll();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BarChart2 className="w-6 h-6 text-primary-500" />
            Estadísticas
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Tu progreso acumulado</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleReset}>
          <RotateCcw className="w-4 h-4" />
          Resetear todo
        </Button>
      </div>

      {/* Global stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'PDFs leídos',   done: doneTeoria,    total: totalTeoria,    color: 'blue'   as const, icon: BookOpen },
          { label: 'Problemas',     done: doneProblemas, total: totalProblemas, color: 'orange' as const, icon: CheckCircle },
          { label: 'Secciones',     done: doneSecciones, total: totalSecciones, color: 'purple' as const, icon: CheckCircle },
          { label: 'Flashcards ✓', done: knownFC,       total: totalFC,        color: 'green'  as const, icon: FlipHorizontal },
        ].map(({ label, done, total, color, icon: Icon }) => (
          <Card key={label} padding="md" className="text-center">
            <Icon className="w-5 h-5 mx-auto mb-2 text-slate-400" />
            <div className="text-2xl font-black">{done}</div>
            <div className="text-xs text-slate-500 mb-2">de {total} {label}</div>
            <ProgressBar value={total > 0 ? Math.round((done / total) * 100) : 0} color={color} />
          </Card>
        ))}
      </div>

      {/* Per-semana breakdown */}
      <Card>
        <h2 className="font-bold mb-4 pb-3 border-b border-slate-200 dark:border-slate-700">Progreso por semana</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="text-xs uppercase tracking-wider text-slate-500 pb-3 pr-4">Semana</th>
                <th className="text-xs uppercase tracking-wider text-slate-500 pb-3 pr-4 text-center">PDFs</th>
                <th className="text-xs uppercase tracking-wider text-slate-500 pb-3 pr-4 text-center">Prob.</th>
                <th className="text-xs uppercase tracking-wider text-slate-500 pb-3 pr-4 text-center">Secciones</th>
                <th className="text-xs uppercase tracking-wider text-slate-500 pb-3 text-center">FC</th>
              </tr>
            </thead>
            <tbody>
              {SEMANAS.map((s) => {
                const sp        = semanas[s.id];
                const dT        = s.teoria.filter((_, i) => sp?.teoria?.[i]).length;
                const dP        = s.problemas.filter((_, i) => sp?.problemas?.[i]).length;
                const allSecIds = [...s.secciones.map((sec) => sec.id), 'practica'];
                const dS        = allSecIds.filter((id) => sp?.secciones?.[id]).length;
                const fcK       = sp?.flashcards?.known ?? 0;
                const fcU       = sp?.flashcards?.unknown ?? 0;
                const tTotal    = s.teoria.length + s.problemas.length;
                const tDone     = dT + dP;
                const pct       = tTotal > 0 ? Math.round((tDone / tTotal) * 100) : 0;

                return (
                  <tr key={s.id} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{s.emoji}</span>
                        <div>
                          <div className="font-semibold text-xs">S{s.id} {s.titulo}</div>
                          <ProgressBar value={pct} color={pct >= 70 ? 'green' : pct >= 40 ? 'orange' : 'blue'} className="w-24 mt-1" />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-center">
                      <Badge variant={dT === s.teoria.length ? 'success' : 'default'}>
                        {dT}/{s.teoria.length}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4 text-center">
                      <Badge variant={dP === s.problemas.length ? 'success' : 'default'}>
                        {dP}/{s.problemas.length}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4 text-center">
                      <Badge variant={dS === allSecIds.length ? 'success' : 'default'}>
                        {dS}/{allSecIds.length}
                      </Badge>
                    </td>
                    <td className="py-3 text-center">
                      {fcK + fcU > 0 ? (
                        <span className="text-xs">
                          <span className="text-emerald-600 font-bold">{fcK}✓</span>
                          {fcU > 0 && <span className="text-red-500 font-bold ml-1">{fcU}✗</span>}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
