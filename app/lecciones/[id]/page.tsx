'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { SEMANAS } from '@/data/curriculum';
import { PRACTICA } from '@/data/practica';
import { useSemanaData } from '@/hooks/useSemanaData';
import { SemanaVisualizer } from '@/components/visualizers/SemanaVisualizer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  ChevronLeft, CheckCircle, Circle, ExternalLink,
  FlipHorizontal, BookOpen, Code2, Lightbulb, AlertCircle,
  ChevronDown, ChevronUp, Eye, EyeOff, Sparkles,
} from 'lucide-react';

const DIFICULTAD_LABEL: Record<number, { label: string; color: string }> = {
  1: { label: 'Trivial',    color: 'bg-slate-100 text-slate-600' },
  2: { label: 'Fácil',      color: 'bg-green-100 text-green-700' },
  3: { label: 'Medio',      color: 'bg-yellow-100 text-yellow-700' },
  4: { label: 'Difícil',    color: 'bg-orange-100 text-orange-700' },
  5: { label: 'Muy difícil',color: 'bg-red-100 text-red-700' },
};

function ProblemaCard({ p, semanaId }: { p: any; semanaId: number }) {
  const [expanded, setExpanded]     = useState(false);
  const [showSol,  setShowSol]      = useState(false);
  const [showHint, setShowHint]     = useState(false);
  const { semanas, toggleProblema } = useStore();
  const sp        = semanas[semanaId];
  const pIdx      = p._idx ?? 0;
  const done      = !!sp?.problemas?.[pIdx];
  const dif       = DIFICULTAD_LABEL[p.dificultad] ?? DIFICULTAD_LABEL[3];

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
        onClick={() => setExpanded(e => !e)}
      >
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${dif.color}`}>
          {dif.label}
        </span>
        <span className="flex-1 font-semibold text-sm">{p.titulo}</span>
        <div className="flex items-center gap-2 flex-shrink-0">
          {p.tags?.slice(0, 2).map((t: string) => (
            <Badge key={t} variant="default" className="text-xs">{t}</Badge>
          ))}
          {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-4 border-t border-slate-100 dark:border-slate-800 pt-4">
          {/* Enunciado */}
          <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap bg-slate-50 dark:bg-slate-800 rounded-lg p-3">
            {p.enunciado}
          </div>

          {/* Entrada / Salida */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
              <div className="text-xs font-bold text-blue-600 mb-1">Entrada</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">{p.entrada}</div>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-3">
              <div className="text-xs font-bold text-emerald-600 mb-1">Salida</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">{p.salida}</div>
            </div>
          </div>

          {/* Ejemplo */}
          {(p.ejemplo?.input || p.ejemplo?.output) && (
            <div className="bg-slate-900 rounded-lg p-3 text-xs font-mono">
              {p.ejemplo.input && (
                <div><span className="text-slate-400">// Input</span><br/>
                  <span className="text-emerald-400 whitespace-pre">{p.ejemplo.input}</span>
                </div>
              )}
              {p.ejemplo.output && (
                <div className="mt-1"><span className="text-slate-400">// Output</span><br/>
                  <span className="text-yellow-300 whitespace-pre">{p.ejemplo.output}</span>
                </div>
              )}
            </div>
          )}

          {/* Idea clave */}
          <div className="flex gap-2 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-0.5">Idea clave</div>
              <div className="text-xs text-slate-700 dark:text-slate-300">{p.idea_clave}</div>
            </div>
          </div>

          {/* Pistas */}
          {p.pistas?.length > 0 && (
            <div>
              <button
                className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 mb-2"
                onClick={() => setShowHint(h => !h)}
              >
                {showHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showHint ? 'Ocultar pistas' : 'Ver pistas'}
              </button>
              {showHint && (
                <div className="space-y-1">
                  {p.pistas.map((pista: string, i: number) => (
                    <div key={i} className="flex gap-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 rounded p-2">
                      <span className="font-bold text-primary-500 flex-shrink-0">{i + 1}.</span>
                      {pista}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Plantilla código */}
          {p.plantilla_codigo && (
            <div>
              <div className="text-xs font-bold text-slate-500 mb-1 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" />
                Plantilla
              </div>
              <pre className="text-xs bg-slate-900 text-slate-200 rounded-lg p-3 overflow-x-auto whitespace-pre">{p.plantilla_codigo}</pre>
            </div>
          )}

          {/* Solución */}
          {p.solucion_codigo && (
            <div>
              <button
                className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 mb-2"
                onClick={() => setShowSol(s => !s)}
              >
                {showSol ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showSol ? 'Ocultar solución' : 'Ver solución'}
              </button>
              {showSol && (
                <pre className="text-xs bg-slate-900 text-emerald-300 rounded-lg p-3 overflow-x-auto whitespace-pre">{p.solucion_codigo}</pre>
              )}
            </div>
          )}

          {/* Errores comunes */}
          {p.errores_comunes?.length > 0 && (
            <div className="flex gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-red-700 dark:text-red-300 mb-1">Errores frecuentes</div>
                <ul className="space-y-0.5">
                  {p.errores_comunes.map((e: string, i: number) => (
                    <li key={i} className="text-xs text-slate-600 dark:text-slate-400">• {e}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Marcar como resuelto */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={done}
              onChange={() => toggleProblema(semanaId, pIdx)}
              className="accent-primary-600 w-4 h-4"
            />
            <span className="text-xs text-slate-600 dark:text-slate-400">Marcar como resuelto</span>
          </label>
        </div>
      )}
    </div>
  );
}

function TeoriaView({ teoria }: { teoria: any }) {
  return (
    <div className="space-y-4">
      <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl border border-primary-200 dark:border-primary-800">
        <div className="text-sm font-semibold text-primary-700 dark:text-primary-300 mb-2">📄 {teoria.titulo}</div>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{teoria.resumen}</p>
        {teoria.conceptos_clave?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {teoria.conceptos_clave.map((c: string) => (
              <Badge key={c} variant="info">{c}</Badge>
            ))}
          </div>
        )}
      </div>

      {/* Secciones */}
      {teoria.secciones?.map((sec: any) => (
        <div key={sec.id} className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 font-semibold text-sm border-b border-slate-200 dark:border-slate-700">
            {sec.titulo}
            {sec.complejidad && (
              <Badge variant="warning" className="ml-2">{sec.complejidad}</Badge>
            )}
          </div>
          <div className="p-4 space-y-3">
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{sec.contenido}</p>
            {sec.codigo && (
              <pre className="text-xs bg-slate-900 text-slate-200 rounded-lg p-3 overflow-x-auto whitespace-pre">{sec.codigo}</pre>
            )}
          </div>
        </div>
      ))}

      {/* Complejidades */}
      {teoria.complejidades && Object.keys(teoria.complejidades).length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(teoria.complejidades).map(([op, comp]) => (
            <div key={op} className="flex justify-between items-center bg-violet-50 dark:bg-violet-900/20 rounded-lg px-3 py-2">
              <span className="text-xs font-semibold capitalize">{op}</span>
              <code className="text-xs font-bold text-violet-700 dark:text-violet-300">{String(comp)}</code>
            </div>
          ))}
        </div>
      )}

      {/* Fórmulas */}
      {teoria.formulas_importantes?.length > 0 && (
        <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
          <div className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-2">📐 Fórmulas importantes</div>
          {teoria.formulas_importantes.map((f: string, i: number) => (
            <code key={i} className="block text-xs text-slate-700 dark:text-slate-300 font-mono mb-1">{f}</code>
          ))}
        </div>
      )}

      {/* Errores frecuentes */}
      {teoria.errores_frecuentes?.length > 0 && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
          <div className="text-xs font-bold text-red-700 dark:text-red-300 mb-2 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" /> Errores frecuentes
          </div>
          {teoria.errores_frecuentes.map((e: string, i: number) => (
            <div key={i} className="text-xs text-slate-600 dark:text-slate-400 mb-1">• {e}</div>
          ))}
        </div>
      )}

      {/* Flashcards extra */}
      {teoria.flashcards_extra?.length > 0 && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-2">🃏 Flashcards del PDF</div>
          <div className="space-y-2">
            {teoria.flashcards_extra.map((fc: any, i: number) => (
              <div key={i} className="text-xs">
                <div className="font-semibold text-slate-700 dark:text-slate-300">P: {fc.q}</div>
                <div className="text-slate-500 dark:text-slate-400 mt-0.5">R: {fc.a}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

type Tab = 'leccion' | 'visualizador' | 'pdf' | 'problemas';

export default function LeccionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const semanaId = parseInt(id, 10);
  const semana   = SEMANAS.find((s) => s.id === semanaId);

  const { toggleTeoria, toggleProblema, toggleSeccion, semanas } = useStore();
  const { data: pdfData, loading: pdfLoading } = useSemanaData(semanaId);

  const [activeSecId, setActiveSecId] = useState<string | null>(null);
  const [activeTab,   setActiveTab]   = useState<Tab>('leccion');

  if (!semana) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-500">Semana no encontrada.</p>
        <Link href="/lecciones" className="text-primary-600 hover:underline mt-2 block">← Volver</Link>
      </div>
    );
  }

  const sp = semanas[semanaId];
  const practicaHtml = PRACTICA[semanaId - 1] ?? '';
  const allSecciones = [
    ...semana.secciones,
    { id: 'practica', titulo: '🧩 Práctica: Resolución de problemas', html: practicaHtml },
  ];
  const activeSec = allSecciones.find((s) => s.id === (activeSecId ?? allSecciones[0].id)) ?? allSecciones[0];

  const tTotal = semana.teoria.length + semana.problemas.length;
  const tDone  = semana.teoria.filter((_, i) => sp?.teoria?.[i]).length
               + semana.problemas.filter((_, i) => sp?.problemas?.[i]).length;
  const pct    = tTotal > 0 ? Math.round((tDone / tTotal) * 100) : 0;

  const pdfProblemas = (pdfData?.problemas ?? []).map((p, i) => ({ ...p, _idx: i }));

  const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'leccion',      label: 'Lección',      icon: <BookOpen className="w-4 h-4" /> },
    { id: 'visualizador', label: 'Visualizador', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'pdf',          label: `Del PDF${pdfData ? ` (${pdfData.teoria.length})` : ''}`, icon: <Code2 className="w-4 h-4" /> },
    { id: 'problemas',    label: `Problemas${pdfData ? ` (${pdfData.problemas.length})` : ''}`, icon: <Lightbulb className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Back + header */}
      <div className="mb-5">
        <Link href="/lecciones" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-primary-600 mb-3 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Todas las lecciones
        </Link>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-md flex-shrink-0" style={{ background: semana.bg }}>
            {semana.emoji}
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-500 dark:text-slate-400">Semana {semana.id}</div>
            <h1 className="text-xl font-black">{semana.titulo}</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">{semana.sub}</p>
          </div>
          <div className="ml-auto">
            <Link href={`/flashcards/${semana.id}`}>
              <Button variant="outline" size="sm">
                <FlipHorizontal className="w-4 h-4" /> Flashcards
              </Button>
            </Link>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <ProgressBar value={pct} color={pct >= 70 ? 'green' : pct >= 40 ? 'orange' : 'blue'} className="flex-1" />
          <span className="text-sm text-slate-500">{tDone}/{tTotal} ítems</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          {/* Sections nav */}
          <Card padding="sm">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Secciones</div>
            <div className="space-y-0.5">
              {allSecciones.map((sec) => {
                const done   = !!sp?.secciones?.[sec.id];
                const active = (activeSecId ?? allSecciones[0].id) === sec.id && activeTab === 'leccion';
                return (
                  <button
                    key={sec.id}
                    onClick={() => { setActiveSecId(sec.id); setActiveTab('leccion'); }}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-xs transition-all ${active ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                  >
                    {done ? <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" /> : <Circle className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />}
                    <span className="truncate">{sec.titulo}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Teoría PDFs */}
          <Card padding="sm">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-1">Teoría</div>
            <div className="space-y-1">
              {semana.teoria.map((t, i) => (
                <label key={i} className="flex items-center gap-2 px-1 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer transition-colors">
                  <input type="checkbox" checked={!!sp?.teoria?.[i]} onChange={() => toggleTeoria(semana.id, i)} className="accent-primary-600 w-3.5 h-3.5 flex-shrink-0" />
                  <span className={`text-xs flex-1 min-w-0 ${sp?.teoria?.[i] ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}>{t.n}</span>
                  <ExternalLink className="w-3 h-3 text-slate-300 flex-shrink-0" />
                </label>
              ))}
            </div>
          </Card>

          {/* Problemas PDF */}
          <Card padding="sm">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-1">Problemas</div>
            <div className="space-y-1">
              {semana.problemas.map((p, i) => (
                <label key={i} className="flex items-center gap-2 px-1 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer transition-colors">
                  <input type="checkbox" checked={!!sp?.problemas?.[i]} onChange={() => toggleProblema(semana.id, i)} className="accent-primary-600 w-3.5 h-3.5 flex-shrink-0" />
                  <span className={`text-xs flex-1 min-w-0 ${sp?.problemas?.[i] ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}>{p.n}</span>
                </label>
              ))}
            </div>
          </Card>
        </div>

        {/* Main */}
        <div className="lg:col-span-3">
          {/* Tabs */}
          <div className="flex gap-1 mb-4 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-slate-700 text-primary-700 dark:text-primary-300 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:block">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab: Visualizador interactivo */}
          {activeTab === 'visualizador' && (
            <Card>
              <SemanaVisualizer semanaId={semana.id} />
            </Card>
          )}

          {/* Tab: Lección (HTML estático) */}
          {activeTab === 'leccion' && (
            <Card>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                <h2 className="font-bold">{activeSec.titulo}</h2>
                <Button
                  variant={sp?.secciones?.[activeSec.id] ? 'success' : 'outline'}
                  size="sm"
                  onClick={() => toggleSeccion(semana.id, activeSec.id)}
                >
                  {sp?.secciones?.[activeSec.id]
                    ? <><CheckCircle className="w-4 h-4" /> Hecha</>
                    : <><Circle className="w-4 h-4" /> Marcar hecha</>}
                </Button>
              </div>
              <div className="lesson-html" dangerouslySetInnerHTML={{ __html: activeSec.html }} />
              <div className="flex justify-between mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
                {(() => {
                  const idx  = allSecciones.findIndex(s => s.id === activeSec.id);
                  const prev = allSecciones[idx - 1];
                  const next = allSecciones[idx + 1];
                  return (
                    <>
                      {prev ? (
                        <Button variant="outline" size="sm" onClick={() => setActiveSecId(prev.id)}>
                          <ChevronLeft className="w-4 h-4" /> Anterior
                        </Button>
                      ) : <div />}
                      {next ? (
                        <Button variant="primary" size="sm" onClick={() => { toggleSeccion(semana.id, activeSec.id); setActiveSecId(next.id); }}>
                          Siguiente <ChevronLeft className="w-4 h-4 rotate-180" />
                        </Button>
                      ) : (
                        <Button variant="success" size="sm" onClick={() => toggleSeccion(semana.id, activeSec.id)}>
                          <CheckCircle className="w-4 h-4" /> Finalizar
                        </Button>
                      )}
                    </>
                  );
                })()}
              </div>
            </Card>
          )}

          {/* Tab: Contenido del PDF */}
          {activeTab === 'pdf' && (
            <div className="space-y-4">
              {pdfLoading ? (
                <Card>
                  <div className="flex items-center justify-center py-12 gap-3">
                    <div className="w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
                    <span className="text-slate-500 text-sm">Cargando contenido del PDF…</span>
                  </div>
                </Card>
              ) : pdfData?.teoria.length === 0 ? (
                <Card>
                  <div className="text-center py-10 text-slate-400 text-sm">
                    Contenido del PDF aún siendo procesado.<br/>
                    Ejecuta <code className="bg-slate-100 px-1 rounded">node extract.js --semana {semanaId}</code>
                  </div>
                </Card>
              ) : (
                pdfData?.teoria.map((doc, i) => (
                  <Card key={i}>
                    <TeoriaView teoria={doc} />
                  </Card>
                ))
              )}
            </div>
          )}

          {/* Tab: Problemas */}
          {activeTab === 'problemas' && (
            <div className="space-y-3">
              {pdfLoading ? (
                <Card>
                  <div className="flex items-center justify-center py-12 gap-3">
                    <div className="w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
                    <span className="text-slate-500 text-sm">Cargando problemas…</span>
                  </div>
                </Card>
              ) : pdfProblemas.length === 0 ? (
                <Card>
                  <div className="text-center py-10 text-slate-400 text-sm">
                    Problemas aún siendo procesados.<br/>
                    Ejecuta <code className="bg-slate-100 px-1 rounded">node extract.js --semana {semanaId} --tipo problemas</code>
                  </div>
                </Card>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-slate-500">{pdfProblemas.length} problemas de la semana {semanaId}</div>
                    <div className="text-xs text-slate-400">
                      {pdfProblemas.filter((_, i) => sp?.problemas?.[i]).length} / {pdfProblemas.length} resueltos
                    </div>
                  </div>
                  {pdfProblemas.map((p, i) => (
                    <ProblemaCard key={p.id || i} p={p} semanaId={semanaId} />
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
