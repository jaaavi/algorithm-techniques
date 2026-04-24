'use client';

import { useMemo } from 'react';
import { SEMANAS } from '@/data/curriculum';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Calendar } from 'lucide-react';

const START = new Date(2026, 3, 20); // April 20, 2026
const DAY_TYPE_LABEL = ['📖 Teoría', '✏️ Problemas', '🔁 Repaso'];
const DAY_TYPE_COLOR = ['bg-blue-100 text-blue-700', 'bg-pink-100 text-pink-700', 'bg-emerald-100 text-emerald-700'];

function dateForDay(d: number) {
  const dt = new Date(START);
  dt.setDate(dt.getDate() + d);
  return dt;
}

function todayDayIdx() {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const s   = new Date(START); s.setHours(0, 0, 0, 0);
  return Math.floor((now.getTime() - s.getTime()) / 86400000);
}

interface DayPlan {
  sem: typeof SEMANAS[0];
  t: number;
  label: string;
  colorClass: string;
}

function dayPlan(d: number): DayPlan | null {
  const si = Math.floor(d / 3);
  if (si >= SEMANAS.length) return null;
  const t = d % 3;
  return { sem: SEMANAS[si], t, label: DAY_TYPE_LABEL[t], colorClass: DAY_TYPE_COLOR[t] };
}

export default function PlanPage() {
  const today = todayDayIdx();

  const days = useMemo(() => {
    return Array.from({ length: 30 }, (_, d) => {
      const date = dateForDay(d);
      const plan = dayPlan(d);
      return { d, date, plan };
    });
  }, []);

  const weeks = useMemo(() => {
    const result: typeof days[] = [];
    let week: typeof days = [];
    const firstDay = START.getDay(); // 0=Sun, 1=Mon...
    for (let i = 0; i < firstDay; i++) week.push({ d: -1, date: new Date(), plan: null });
    for (const day of days) {
      week.push(day);
      if (week.length === 7) { result.push(week); week = []; }
    }
    if (week.length > 0) {
      while (week.length < 7) week.push({ d: -1, date: new Date(), plan: null });
      result.push(week);
    }
    return result;
  }, [days]);

  const todayPlan = today >= 0 && today < 30 ? dayPlan(today) : null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Calendar className="w-6 h-6 text-primary-500" />
          Plan de Estudio — 30 Días
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Inicio: 20 de abril de 2026 · 3 días por semana (Teoría → Problemas → Repaso)
        </p>
      </div>

      {/* Today's card */}
      {todayPlan && (
        <Card className="mb-6 bg-gradient-to-br from-primary-600 to-violet-600 text-white border-0">
          <div className="text-xs font-bold uppercase opacity-60 mb-1">Hoy — Día {today + 1}</div>
          <h2 className="text-lg font-black mb-1">
            {todayPlan.sem.emoji} {todayPlan.sem.titulo}
          </h2>
          <div className="text-sm opacity-80 mb-3">{todayPlan.label}</div>
          <div className="flex gap-2">
            <Badge className="bg-white/20 text-white border-0">{todayPlan.sem.teoria.length} PDFs teoría</Badge>
            <Badge className="bg-white/20 text-white border-0">{todayPlan.sem.problemas.length} problemas</Badge>
          </div>
        </Card>
      )}

      {/* Calendar */}
      <Card>
        {/* Day headers */}
        <div className="grid grid-cols-7 mb-2">
          {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map((d) => (
            <div key={d} className="text-center text-xs font-bold text-slate-400 uppercase py-1">{d}</div>
          ))}
        </div>

        {/* Weeks */}
        <div className="space-y-1">
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-1">
              {week.map(({ d, date, plan }, di) => {
                if (d < 0) return <div key={di} />;
                const isToday   = d === today;
                const isPast    = d < today;
                const isFuture  = d > today;

                return (
                  <div
                    key={di}
                    className={`rounded-xl p-2 min-h-[72px] border-2 transition-all ${
                      isToday
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : isPast
                          ? 'border-slate-100 dark:border-slate-800 bg-emerald-50 dark:bg-emerald-900/10'
                          : 'border-slate-100 dark:border-slate-800 opacity-60'
                    }`}
                  >
                    <div className={`text-sm font-bold ${isToday ? 'text-primary-600' : 'text-slate-700 dark:text-slate-300'}`}>
                      {date.getDate()}
                    </div>
                    <div className="text-[9px] text-slate-400 mb-1">
                      {date.toLocaleDateString('es', { month: 'short' })}
                    </div>
                    {plan && (
                      <>
                        <div className={`text-[9px] font-bold px-1 py-0.5 rounded-md inline-block mb-0.5 ${plan.colorClass}`}>
                          {plan.label}
                        </div>
                        <div className="text-[9px] text-slate-500 truncate" title={plan.sem.titulo}>
                          {plan.sem.emoji} S{plan.sem.id}
                        </div>
                      </>
                    )}
                    {isToday && <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-primary-500" />}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Card>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-4">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <div className="w-3 h-3 rounded bg-blue-100" /> Teoría
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <div className="w-3 h-3 rounded bg-pink-100" /> Problemas
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <div className="w-3 h-3 rounded bg-emerald-100" /> Repaso
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <div className="w-3 h-3 rounded border-2 border-primary-500" /> Hoy
        </div>
      </div>
    </div>
  );
}
