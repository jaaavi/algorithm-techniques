'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useProblemas } from '@/hooks/useSemanaData';
import { SEMANAS } from '@/data/curriculum';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Lightbulb, Search, Filter, ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';
import { useStore } from '@/store/useStore';

const DIFICULTAD_COLOR: Record<number, string> = {
  1: 'bg-slate-100 text-slate-600',
  2: 'bg-green-100 text-green-700',
  3: 'bg-yellow-100 text-yellow-700',
  4: 'bg-orange-100 text-orange-700',
  5: 'bg-red-100 text-red-700',
};
const DIFICULTAD_LABEL: Record<number, string> = {
  1: 'Trivial', 2: 'Fácil', 3: 'Medio', 4: 'Difícil', 5: 'Muy difícil',
};

export default function ProblemasPage() {
  const { problemas, loading } = useProblemas();
  const { semanas, toggleProblema } = useStore();
  const [search,      setSearch]      = useState('');
  const [filterSem,   setFilterSem]   = useState<number | null>(null);
  const [filterDif,   setFilterDif]   = useState<number | null>(null);
  const [expandedId,  setExpandedId]  = useState<string | null>(null);
  const [showSol,     setShowSol]     = useState<Record<string, boolean>>({});
  const [showHint,    setShowHint]    = useState<Record<string, boolean>>({});

  const filtered = problemas.filter(p => {
    if (filterSem && p.semana !== filterSem) return false;
    if (filterDif && p.dificultad !== filterDif) return false;
    if (search) {
      const q = search.toLowerCase();
      return p.titulo.toLowerCase().includes(q) || p.enunciado?.toLowerCase().includes(q) || p.tags?.some((t: string) => t.toLowerCase().includes(q));
    }
    return true;
  });

  const totalResueltos = problemas.filter((p, i) => {
    const sp = semanas[p.semana];
    return sp?.problemas?.[i] ?? false;
  }).length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-amber-500" />
            Problemas
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
            {loading ? '…' : `${problemas.length} problemas de las 10 semanas`}
            {totalResueltos > 0 && ` · ${totalResueltos} resueltos`}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar problema o tag…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:border-primary-500"
          />
        </div>
        <select
          value={filterSem ?? ''}
          onChange={e => setFilterSem(e.target.value ? Number(e.target.value) : null)}
          className="text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none"
        >
          <option value="">Todas las semanas</option>
          {SEMANAS.map(s => (
            <option key={s.id} value={s.id}>{s.emoji} Semana {s.id}: {s.titulo}</option>
          ))}
        </select>
        <select
          value={filterDif ?? ''}
          onChange={e => setFilterDif(e.target.value ? Number(e.target.value) : null)}
          className="text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none"
        >
          <option value="">Todas las dificultades</option>
          {[1,2,3,4,5].map(d => (
            <option key={d} value={d}>{DIFICULTAD_LABEL[d]}</option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <div className="text-xs text-slate-400 mb-4">
        {loading ? 'Cargando…' : `${filtered.length} resultado${filtered.length !== 1 ? 's' : ''}`}
      </div>

      {/* Problem list */}
      <div className="space-y-3">
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" />
          ))
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            No se encontraron problemas con esos filtros.
          </div>
        ) : (
          filtered.map((p) => {
            const expanded  = expandedId === p.id;
            const semana    = SEMANAS.find(s => s.id === p.semana);
            const isSolShown = showSol[p.id];
            const isHintShown = showHint[p.id];

            return (
              <Card key={p.id} padding="none" className="overflow-hidden">
                {/* Header row */}
                <button
                  className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  onClick={() => setExpandedId(expanded ? null : p.id)}
                >
                  {semana && (
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
                      style={{ background: semana.bg }}
                    >
                      {semana.emoji}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${DIFICULTAD_COLOR[p.dificultad] ?? ''}`}>
                        {DIFICULTAD_LABEL[p.dificultad]}
                      </span>
                      <span className="text-xs text-slate-400">S{p.semana}</span>
                      {p.tags?.slice(0,3).map((t: string) => (
                        <Badge key={t} variant="default" className="text-xs">{t}</Badge>
                      ))}
                    </div>
                    <div className="font-semibold text-sm truncate">{p.titulo}</div>
                  </div>
                  {expanded ? <ChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />}
                </button>

                {/* Expanded content */}
                {expanded && (
                  <div className="px-4 pb-5 space-y-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                    {/* Enunciado */}
                    <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                      {p.enunciado}
                    </div>

                    {/* Entrada / Salida */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3">
                        <div className="text-xs font-bold text-blue-600 mb-1">Entrada</div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{p.entrada}</div>
                      </div>
                      <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3">
                        <div className="text-xs font-bold text-emerald-600 mb-1">Salida</div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{p.salida}</div>
                      </div>
                    </div>

                    {/* Restricciones */}
                    {p.restricciones && p.restricciones !== 'No especificadas' && (
                      <div className="text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 rounded-xl p-3">
                        <strong className="text-slate-600 dark:text-slate-400">Restricciones:</strong> {p.restricciones}
                      </div>
                    )}

                    {/* Ejemplo */}
                    {(p.ejemplo?.input || p.ejemplo?.output) && (
                      <div className="bg-slate-900 rounded-xl p-4 text-xs font-mono space-y-2">
                        {p.ejemplo.input && (
                          <div>
                            <div className="text-slate-500 mb-1">// Entrada de ejemplo</div>
                            <div className="text-emerald-400 whitespace-pre">{p.ejemplo.input}</div>
                          </div>
                        )}
                        {p.ejemplo.output && (
                          <div>
                            <div className="text-slate-500 mb-1">// Salida esperada</div>
                            <div className="text-yellow-300 whitespace-pre">{p.ejemplo.output}</div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Idea clave + estrategia */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-3">
                        <div className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-1">💡 Idea clave</div>
                        <p className="text-xs text-slate-700 dark:text-slate-300">{p.idea_clave}</p>
                      </div>
                      <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-xl p-3">
                        <div className="text-xs font-bold text-primary-700 dark:text-primary-300 mb-2">📋 Estrategia</div>
                        <ol className="space-y-1">
                          {p.estrategia?.map((step: string, i: number) => (
                            <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex gap-1.5">
                              <span className="font-bold text-primary-500">{i+1}.</span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* Pistas */}
                    {p.pistas?.length > 0 && (
                      <div>
                        <button className="text-xs font-semibold text-primary-600 flex items-center gap-1.5 mb-2"
                          onClick={() => setShowHint(h => ({...h, [p.id]: !h[p.id]}))}>
                          {isHintShown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          {isHintShown ? 'Ocultar pistas' : 'Ver pistas'}
                        </button>
                        {isHintShown && (
                          <div className="space-y-1.5">
                            {p.pistas.map((pista: string, i: number) => (
                              <div key={i} className="flex gap-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 rounded-lg p-2">
                                <span className="font-bold text-primary-500 flex-shrink-0">{i+1}.</span>
                                {pista}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Plantilla */}
                    {p.plantilla_codigo && (
                      <div>
                        <div className="text-xs font-bold text-slate-500 mb-1.5">Plantilla C++</div>
                        <pre className="text-xs bg-slate-900 text-slate-300 rounded-xl p-3 overflow-x-auto whitespace-pre">{p.plantilla_codigo}</pre>
                      </div>
                    )}

                    {/* Solución */}
                    {p.solucion_codigo && (
                      <div>
                        <button className="text-xs font-semibold text-rose-600 flex items-center gap-1.5 mb-2"
                          onClick={() => setShowSol(s => ({...s, [p.id]: !s[p.id]}))}>
                          {isSolShown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          {isSolShown ? 'Ocultar solución' : 'Ver solución completa'}
                        </button>
                        {isSolShown && (
                          <pre className="text-xs bg-slate-900 text-emerald-300 rounded-xl p-3 overflow-x-auto whitespace-pre">{p.solucion_codigo}</pre>
                        )}
                      </div>
                    )}

                    {/* Explicación + errores */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {p.explicacion && (
                        <div className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 rounded-xl p-3 leading-relaxed">
                          <div className="font-bold text-slate-700 dark:text-slate-300 mb-1">📖 Explicación</div>
                          {p.explicacion}
                        </div>
                      )}
                      {p.errores_comunes?.length > 0 && (
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3">
                          <div className="text-xs font-bold text-red-700 dark:text-red-300 mb-1.5">⚠️ Errores frecuentes</div>
                          {p.errores_comunes.map((e: string, i: number) => (
                            <div key={i} className="text-xs text-slate-600 dark:text-slate-400 mb-1">• {e}</div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Acciones */}
                    <div className="flex items-center justify-between pt-2">
                      <Link href={`/lecciones/${p.semana}`}
                        className="text-xs text-primary-600 hover:underline">
                        → Ver lección S{p.semana}: {SEMANAS.find(s=>s.id===p.semana)?.titulo}
                      </Link>
                    </div>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
