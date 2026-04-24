'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTests } from '@/hooks/useTests';
import { useTestStore, getSemanaTestStats } from '@/store/useTestStore';
import { SEMANAS } from '@/data/curriculum';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import {
  GraduationCap, Dumbbell, AlertCircle, BarChart2,
  ChevronRight, FileQuestion, RotateCcw,
} from 'lucide-react';

export default function TestsPage() {
  const { questions, loading } = useTests();
  const { history, sessions, resetAll } = useTestStore();

  // Group questions by semana
  const bySemana = SEMANAS.map(s => ({
    semana: s,
    questions: questions.filter(q => q.semana === s.id),
  })).filter(g => g.questions.length > 0);

  // Global stats
  const totalQ     = questions.length;
  const totalSeen  = Object.keys(history).filter(id => history[id]?.length > 0).length;
  const totalOk    = Object.values(history).reduce((acc, results) => acc + results.filter(r => r.correct).length, 0);
  const totalTries = Object.values(history).reduce((acc, results) => acc + results.length, 0);
  const globalAcc  = totalTries > 0 ? Math.round((totalOk / totalTries) * 100) : 0;
  const lastSession = sessions.at(-1);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 flex items-center justify-center gap-3">
        <div className="w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
        <span className="text-slate-500">Cargando tests…</span>
      </div>
    );
  }

  if (totalQ === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <FileQuestion className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">No hay tests generados aún</h2>
        <p className="text-slate-500 text-sm mb-6">
          Ejecuta el script de extracción para procesar las imágenes de cuestionarios:
        </p>
        <code className="block bg-slate-900 text-emerald-300 rounded-xl px-4 py-3 text-sm font-mono text-left">
          node extract-tests.js
        </code>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-primary-500" />
            Tests
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
            {totalQ} preguntas de cuestionarios · {bySemana.length} módulos disponibles
          </p>
        </div>

        {/* Global stats */}
        {totalSeen > 0 && (
          <Card padding="sm" className="flex items-center gap-4 min-w-[220px]">
            <div className="text-center">
              <div className="text-2xl font-black text-primary-600">{globalAcc}%</div>
              <div className="text-xs text-slate-500">acierto global</div>
            </div>
            <div className="flex-1">
              <ProgressBar value={globalAcc} color={globalAcc >= 70 ? 'green' : globalAcc >= 40 ? 'orange' : 'red'} />
              <p className="text-xs text-slate-500 mt-1">{totalSeen}/{totalQ} vistas</p>
            </div>
          </Card>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/tests/all?modo=training">
          <Card className="flex items-center gap-3 hover:border-violet-400 transition-colors cursor-pointer group">
            <div className="p-3 rounded-xl bg-violet-100 dark:bg-violet-900/30 text-violet-600 group-hover:bg-violet-500 group-hover:text-white transition-colors">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Entrenamiento</div>
              <div className="text-xs text-slate-500">Feedback inmediato</div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 ml-auto group-hover:text-violet-500" />
          </Card>
        </Link>

        <Link href="/tests/all?modo=exam">
          <Card className="flex items-center gap-3 hover:border-primary-400 transition-colors cursor-pointer group">
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Modo Examen</div>
              <div className="text-xs text-slate-500">Sin feedback hasta el final</div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 ml-auto group-hover:text-primary-500" />
          </Card>
        </Link>

        <Link href="/tests/falladas">
          <Card className="flex items-center gap-3 hover:border-red-400 transition-colors cursor-pointer group">
            <div className="p-3 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Solo Falladas</div>
              <div className="text-xs text-slate-500">
                {Object.values(history).filter(r => r.some(x => !x.correct)).length} pendientes
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 ml-auto group-hover:text-red-500" />
          </Card>
        </Link>
      </div>

      {/* By semana */}
      <div>
        <h2 className="text-lg font-bold mb-4">Por semana</h2>
        <div className="space-y-3">
          {bySemana.map(({ semana, questions: qs }) => {
            const stats = getSemanaTestStats(history, qs);
            const autoevaluacion = qs.filter(q => q.tipo === 'autoevaluacion');
            const control        = qs.filter(q => q.tipo === 'control');
            const pct = stats.accuracy;

            return (
              <Card key={semana.id} className="p-4">
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: semana.bg }}>
                    {semana.emoji}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Semana {semana.id}</span>
                      {autoevaluacion.length > 0 && <Badge variant="default">{autoevaluacion.length} autoevaluación</Badge>}
                      {control.length > 0        && <Badge variant="info">{control.length} control</Badge>}
                    </div>
                    <div className="font-bold truncate">{semana.titulo}</div>
                    {stats.seen > 0 && (
                      <div className="flex items-center gap-2 mt-1">
                        <ProgressBar value={pct} color={pct >= 70 ? 'green' : pct >= 40 ? 'orange' : 'red'} className="flex-1 max-w-[120px]" />
                        <span className="text-xs text-slate-500">{pct}% · {stats.seen}/{qs.length} vistas</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 flex-shrink-0">
                    <Link href={`/tests/${semana.id}?modo=training`}>
                      <Button variant="outline" size="sm">
                        <Dumbbell className="w-3.5 h-3.5" />
                        <span className="hidden sm:block">Entrenar</span>
                      </Button>
                    </Link>
                    <Link href={`/tests/${semana.id}?modo=exam`}>
                      <Button variant="primary" size="sm">
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span className="hidden sm:block">Examen</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Session history */}
      {sessions.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold">Historial de sesiones</h2>
            <button onClick={() => resetAll()} className="text-xs text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1">
              <RotateCcw className="w-3.5 h-3.5" /> Resetear progreso
            </button>
          </div>
          <Card padding="none">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <th className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-4 py-2.5">Semana</th>
                  <th className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-4 py-2.5">Tipo</th>
                  <th className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-4 py-2.5">Puntuación</th>
                  <th className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-4 py-2.5">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {sessions.slice().reverse().slice(0, 15).map((sess, i) => {
                  const pct  = Math.round((sess.correct / sess.total) * 100);
                  const sem  = SEMANAS.find(s => s.id === sess.semana);
                  const date = new Date(sess.date).toLocaleDateString('es', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
                  return (
                    <tr key={i} className="border-b border-slate-50 dark:border-slate-800/50 last:border-0">
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span>{sem?.emoji}</span>
                          <span className="text-xs text-slate-600 dark:text-slate-400">S{sess.semana}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <Badge variant={sess.tipo === 'exam' ? 'info' : 'success'} className="text-xs">
                          {sess.tipo}
                        </Badge>
                      </td>
                      <td className="px-4 py-2.5">
                        <span className={`font-bold ${pct >= 70 ? 'text-emerald-600' : pct >= 40 ? 'text-amber-500' : 'text-red-500'}`}>
                          {pct}%
                        </span>
                        <span className="text-xs text-slate-400 ml-1">({sess.correct}/{sess.total})</span>
                      </td>
                      <td className="px-4 py-2.5 text-xs text-slate-400">{date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>
        </div>
      )}
    </div>
  );
}
