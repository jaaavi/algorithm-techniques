'use client';

import { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useTests } from '@/hooks/useTests';
import { useTestStore } from '@/store/useTestStore';
import { SEMANAS } from '@/data/curriculum';
import { TestSession, type TestMode } from '@/components/TestSession';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  ChevronLeft, GraduationCap, Dumbbell, AlertCircle,
  Shuffle, FileQuestion,
} from 'lucide-react';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function TestSemanaPage() {
  const { semana: semanaParam } = useParams<{ semana: string }>();
  const searchParams = useSearchParams();

  const isAll       = semanaParam === 'all';
  const semanaId    = isAll ? undefined : parseInt(semanaParam, 10);
  const isFalladas  = semanaParam === 'falladas';

  const initMode    = (searchParams.get('modo') ?? 'training') as TestMode;
  const { questions: allQuestions, loading } = useTests(isAll || isFalladas ? undefined : semanaId);
  const { history, resetSemana }             = useTestStore();

  const [mode,       setMode]       = useState<TestMode>(initMode);
  const [tipo,       setTipo]       = useState<string>('todos');
  const [randomize,  setRandomize]  = useState(true);
  const [numQ,       setNumQ]       = useState(20);
  const [started,    setStarted]    = useState(false);
  const [sessionKey, setSessionKey] = useState(0);

  const semana = SEMANAS.find(s => s.id === semanaId);

  // Filter questions
  const filteredQuestions = useMemo(() => {
    let qs = allQuestions;

    if (isFalladas) {
      qs = qs.filter(q => {
        const results = history[q.id] ?? [];
        return results.length > 0 && results.some(r => !r.correct);
      });
    }

    if (!isAll && !isFalladas && semanaId) {
      qs = qs.filter(q => q.semana === semanaId);
    }

    if (tipo !== 'todos') {
      qs = qs.filter(q => q.tipo === tipo);
    }

    return qs;
  }, [allQuestions, isFalladas, isAll, semanaId, tipo, history]);

  const sessionQuestions = useMemo(() => {
    const base = randomize ? shuffle(filteredQuestions) : filteredQuestions;
    return base.slice(0, numQ);
  }, [filteredQuestions, randomize, numQ, sessionKey]); // eslint-disable-line

  const tipos = useMemo(() => {
    const set = new Set(allQuestions.filter(q => !semanaId || q.semana === semanaId).map(q => q.tipo));
    return Array.from(set);
  }, [allQuestions, semanaId]);

  // Stats for this semana
  const seen    = filteredQuestions.filter(q => (history[q.id]?.length ?? 0) > 0).length;
  const failed  = filteredQuestions.filter(q => {
    const r = history[q.id] ?? [];
    return r.length > 0 && r.some(x => !x.correct);
  }).length;
  const totalOk = filteredQuestions.reduce((acc, q) => acc + (history[q.id] ?? []).filter(r => r.correct).length, 0);
  const totalTries = filteredQuestions.reduce((acc, q) => acc + (history[q.id] ?? []).length, 0);
  const accuracy = totalTries > 0 ? Math.round((totalOk / totalTries) * 100) : 0;

  function startSession() {
    setSessionKey(k => k + 1);
    setStarted(true);
  }

  function finishSession() {
    setStarted(false);
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 flex items-center justify-center gap-3">
        <div className="w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
        <span className="text-slate-500">Cargando preguntas…</span>
      </div>
    );
  }

  // Active session
  if (started && sessionQuestions.length > 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-4">
        <button
          onClick={finishSession}
          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-primary-600 mb-4 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Abandonar sesión
        </button>
        <TestSession
          key={sessionKey}
          questions={sessionQuestions}
          mode={mode}
          semana={semanaId ?? 0}
          onFinish={finishSession}
        />
      </div>
    );
  }

  const title = isFalladas ? 'Solo Falladas' : isAll ? 'Todos los tests' : semana ? semana.titulo : `Semana ${semanaId}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Back */}
      <div>
        <Link href="/tests" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-primary-600 mb-4 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Todos los tests
        </Link>

        <div className="flex items-center gap-4">
          {semana && (
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: semana.bg }}>
              {semana.emoji}
            </div>
          )}
          <div>
            {semana && <div className="text-sm font-semibold text-slate-500">Semana {semana.id}</div>}
            <h1 className="text-xl font-black">{title}</h1>
            <div className="flex gap-2 mt-1">
              {filteredQuestions.length > 0 && <Badge variant="default">{filteredQuestions.length} preguntas</Badge>}
              {failed > 0 && <Badge variant="error">{failed} falladas</Badge>}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      {seen > 0 && (
        <Card padding="sm" className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-2xl font-black text-primary-600">{accuracy}%</div>
            <div className="text-xs text-slate-500">acierto</div>
          </div>
          <div className="flex-1">
            <ProgressBar value={accuracy} color={accuracy >= 70 ? 'green' : accuracy >= 40 ? 'orange' : 'red'} className="mb-1" />
            <div className="flex justify-between text-xs text-slate-500">
              <span>{seen}/{filteredQuestions.length} vistas</span>
              <span>{failed} a repasar</span>
            </div>
          </div>
        </Card>
      )}

      {filteredQuestions.length === 0 ? (
        <Card className="text-center py-12">
          <FileQuestion className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <div className="font-semibold text-slate-600 dark:text-slate-400 mb-1">
            {isFalladas ? 'No tienes preguntas falladas' : 'No hay preguntas para esta semana'}
          </div>
          <p className="text-sm text-slate-400">
            {isFalladas ? '¡Buen trabajo! Responde algunos tests primero.' : 'Ejecuta el script de extracción.'}
          </p>
        </Card>
      ) : (
        <>
          {/* Config */}
          <Card>
            <h2 className="font-bold mb-4 text-sm uppercase tracking-wider text-slate-500">Configuración</h2>

            {/* Mode */}
            <div className="mb-5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">Modo</label>
              <div className="grid grid-cols-2 gap-2">
                {([['training', 'Entrenamiento', 'Feedback inmediato tras cada respuesta', Dumbbell],
                   ['exam',     'Examen',        'Sin feedback hasta el final',             GraduationCap]] as const).map(([m, label, desc, Icon]) => (
                  <button key={m} onClick={() => setMode(m as TestMode)}
                    className={`flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all ${mode === m ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'}`}>
                    <div className={`p-1.5 rounded-lg ${mode === m ? 'bg-primary-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{label}</div>
                      <div className="text-xs text-slate-500">{desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Tipo filter */}
            {tipos.length > 1 && (
              <div className="mb-5">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">Tipo de cuestionario</label>
                <div className="flex gap-2 flex-wrap">
                  {['todos', ...tipos].map(t => (
                    <button key={t} onClick={() => setTipo(t)}
                      className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${tipo === t ? 'bg-primary-600 text-white border-primary-600' : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-primary-400'}`}>
                      {t === 'todos' ? 'Todos' : t === 'autoevaluacion' ? 'Autoevaluación' : 'Control'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Number of questions */}
            <div className="mb-5">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Número de preguntas</label>
                <span className="text-sm font-bold text-primary-600">{Math.min(numQ, filteredQuestions.length)} / {filteredQuestions.length}</span>
              </div>
              <input type="range" min={1} max={filteredQuestions.length} value={Math.min(numQ, filteredQuestions.length)}
                onChange={e => setNumQ(Number(e.target.value))}
                className="w-full h-2 appearance-none rounded-full cursor-pointer accent-primary-600 bg-slate-200 dark:bg-slate-700"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1</span>
                <div className="flex gap-2">
                  {[5, 10, 15, 20].filter(n => n <= filteredQuestions.length).map(n => (
                    <button key={n} onClick={() => setNumQ(n)} className="hover:text-primary-600 transition-colors">{n}</button>
                  ))}
                </div>
                <span>{filteredQuestions.length}</span>
              </div>
            </div>

            {/* Randomize */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={randomize} onChange={e => setRandomize(e.target.checked)} className="accent-primary-600 w-4 h-4" />
              <div>
                <div className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Shuffle className="w-3.5 h-3.5" /> Orden aleatorio
                </div>
                <div className="text-xs text-slate-400">Mezcla las preguntas en cada sesión</div>
              </div>
            </label>
          </Card>

          {/* Start button */}
          <Button size="lg" className="w-full" onClick={startSession}>
            {mode === 'exam' ? <GraduationCap className="w-5 h-5" /> : <Dumbbell className="w-5 h-5" />}
            Comenzar {mode === 'exam' ? 'examen' : 'entrenamiento'} ({Math.min(numQ, filteredQuestions.length)} preguntas)
          </Button>
        </>
      )}
    </div>
  );
}
