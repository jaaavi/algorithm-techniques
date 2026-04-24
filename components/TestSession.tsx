'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ChevronRight, ChevronLeft, Trophy, AlertCircle, Eye } from 'lucide-react';
import type { TestQuestion } from '@/hooks/useTests';
import { useTestStore } from '@/store/useTestStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { cn } from '@/lib/cn';

export type TestMode = 'training' | 'exam';

interface Props {
  questions:   TestQuestion[];
  mode:        TestMode;
  semana:      number;
  onFinish:    () => void;
}

interface AnswerState {
  selected:  string | null;
  confirmed: boolean;
}

// ── Results screen ────────────────────────────────────────────────────────

function ResultsScreen({
  questions, answers, durationMs, onRetry, onExit,
}: {
  questions:  TestQuestion[];
  answers:    AnswerState[];
  durationMs: number;
  onRetry:    () => void;
  onExit:     () => void;
}) {
  const correct  = answers.filter((a, i) => a.confirmed && a.selected === questions[i].correcta).length;
  const answered = answers.filter(a => a.confirmed).length;
  const pct      = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
  const mins     = Math.floor(durationMs / 60000);
  const secs     = Math.floor((durationMs % 60000) / 1000);

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-6 text-center">
      <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto"
        style={{ background: pct >= 70 ? 'linear-gradient(135deg,#10b981,#059669)' : pct >= 40 ? 'linear-gradient(135deg,#f59e0b,#d97706)' : 'linear-gradient(135deg,#ef4444,#dc2626)' }}>
        <Trophy className="w-12 h-12 text-white" />
      </div>

      <div>
        <div className="text-4xl font-black">{pct}%</div>
        <div className="text-slate-500 mt-1">{correct} correctas de {questions.length}</div>
        <div className="text-xs text-slate-400 mt-1">{mins}m {secs}s</div>
      </div>

      <ProgressBar
        value={pct}
        color={pct >= 70 ? 'green' : pct >= 40 ? 'orange' : 'red'}
        className="max-w-xs mx-auto"
      />

      <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
        <div className="text-center p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
          <div className="text-2xl font-black text-emerald-600">{correct}</div>
          <div className="text-xs text-slate-500">Correctas</div>
        </div>
        <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-xl">
          <div className="text-2xl font-black text-red-500">{answered - correct}</div>
          <div className="text-xs text-slate-500">Incorrectas</div>
        </div>
        <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
          <div className="text-2xl font-black text-slate-600 dark:text-slate-300">{questions.length - answered}</div>
          <div className="text-xs text-slate-500">Sin responder</div>
        </div>
      </div>

      {/* Review wrong answers */}
      {answers.some((a, i) => a.confirmed && a.selected !== questions[i].correcta) && (
        <div className="text-left space-y-3">
          <div className="font-bold text-sm text-slate-600 dark:text-slate-400">Respuestas incorrectas:</div>
          {questions.map((q, i) => {
            const a = answers[i];
            if (!a.confirmed || a.selected === q.correcta) return null;
            return (
              <Card key={q.id} padding="sm" className="border-red-200 dark:border-red-800 text-left">
                <p className="text-sm font-medium mb-2">{q.pregunta.slice(0, 120)}{q.pregunta.length > 120 ? '…' : ''}</p>
                <div className="flex gap-2 text-xs flex-wrap">
                  <span className="px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600">
                    Tu respuesta: {a.selected?.toUpperCase()} — {q.opciones[a.selected ?? ''] ?? '?'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600">
                    Correcta: {q.correcta.toUpperCase()} — {q.opciones[q.correcta]}
                  </span>
                </div>
                {q.explicacion && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 italic">{q.explicacion}</p>
                )}
              </Card>
            );
          })}
        </div>
      )}

      <div className="flex justify-center gap-3">
        <Button variant="outline" onClick={onRetry}>Repetir test</Button>
        <Button variant="primary" onClick={onExit}>Salir</Button>
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

export function TestSession({ questions, mode, semana, onFinish }: Props) {
  const { recordAnswer, addSession } = useTestStore();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers,    setAnswers]    = useState<AnswerState[]>(
    () => questions.map(() => ({ selected: null, confirmed: false }))
  );
  const [finished,   setFinished]   = useState(false);
  const startTime = useRef(Date.now());

  const q       = questions[currentIdx];
  const answer  = answers[currentIdx];
  const optKeys = Object.keys(q?.opciones ?? {}).sort();

  const select = useCallback((opt: string) => {
    if (answers[currentIdx].confirmed) return;
    setAnswers(prev => prev.map((a, i) => i === currentIdx ? { ...a, selected: opt } : a));
  }, [currentIdx, answers]);

  const confirm = useCallback(() => {
    if (!answer.selected || answer.confirmed) return;
    const isCorrect = answer.selected === q.correcta;
    setAnswers(prev => prev.map((a, i) => i === currentIdx ? { ...a, confirmed: true } : a));
    recordAnswer(q.id, answer.selected, isCorrect);
    if (mode === 'training' && currentIdx === questions.length - 1) {
      // last question in training — don't auto-finish, let user click
    }
  }, [answer, q, currentIdx, mode, questions.length, recordAnswer]);

  const next = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1);
    } else {
      finish();
    }
  }, [currentIdx, questions.length]);

  const prev = useCallback(() => {
    if (currentIdx > 0) setCurrentIdx(i => i - 1);
  }, [currentIdx]);

  function finish() {
    const durationMs = Date.now() - startTime.current;
    const correct    = answers.filter((a, i) => a.confirmed && a.selected === questions[i].correcta).length;
    addSession({ semana, tipo: questions[0]?.tipo ?? 'cuestionario', date: Date.now(), total: questions.length, correct, durationMs });
    setFinished(true);
  }

  function retry() {
    setCurrentIdx(0);
    setAnswers(questions.map(() => ({ selected: null, confirmed: false })));
    setFinished(false);
    startTime.current = Date.now();
  }

  // Keyboard navigation
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      const key = e.key.toLowerCase();
      if (['a','b','c','d'].includes(key) && !answer.confirmed) { select(key); return; }
      if (e.key === 'Enter') { if (!answer.confirmed) confirm(); else next(); }
      if (e.key === 'ArrowRight' && answer.confirmed) next();
      if (e.key === 'ArrowLeft') prev();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [answer, confirm, next, prev, select]);

  if (finished) {
    return (
      <ResultsScreen
        questions={questions}
        answers={answers}
        durationMs={Date.now() - startTime.current}
        onRetry={retry}
        onExit={onFinish}
      />
    );
  }

  if (!q) return null;

  const isCorrect     = answer.confirmed && answer.selected === q.correcta;
  const isWrong       = answer.confirmed && answer.selected !== q.correcta;
  const correctSoFar  = answers.filter((a, i) => a.confirmed && a.selected === questions[i].correcta).length;
  const answeredCount = answers.filter(a => a.confirmed).length;

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-slate-500">
            {currentIdx + 1} / {questions.length}
          </span>
          <Badge variant={mode === 'exam' ? 'info' : 'success'}>
            {mode === 'exam' ? 'Examen' : 'Entrenamiento'}
          </Badge>
          {q.revision_manual && (
            <Badge variant="warning">Revisar</Badge>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-emerald-600 font-bold">{correctSoFar}✓</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-500">{answeredCount} respondidas</span>
        </div>
      </div>

      {/* Progress bar */}
      <ProgressBar
        value={((currentIdx) / questions.length) * 100}
        color="blue"
      />

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card>
            <div className="text-xs text-slate-400 mb-3 flex items-center gap-2">
              <span>S{q.semana}</span>
              <span>·</span>
              <span>{q.tema}</span>
              <span>·</span>
              <span className="italic">{q.tipo === 'autoevaluacion' ? 'Autoevaluación' : 'Control'}</span>
            </div>
            <p className="text-base font-medium leading-relaxed mb-6 text-slate-800 dark:text-slate-200">
              {q.pregunta}
            </p>

            {/* Options */}
            <div className="space-y-2.5">
              {optKeys.map(opt => {
                const text       = q.opciones[opt];
                const isSelected = answer.selected === opt;
                const isCorrectOpt = answer.confirmed && opt === q.correcta;
                const isWrongOpt   = answer.confirmed && isSelected && opt !== q.correcta;

                return (
                  <button
                    key={opt}
                    onClick={() => select(opt)}
                    disabled={answer.confirmed}
                    className={cn(
                      'w-full flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all duration-150',
                      answer.confirmed
                        ? isCorrectOpt
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                          : isWrongOpt
                            ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
                            : 'border-slate-200 dark:border-slate-700 opacity-60'
                        : isSelected
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800',
                    )}
                  >
                    <span className={cn(
                      'w-7 h-7 rounded-lg flex items-center justify-center text-sm font-black flex-shrink-0',
                      answer.confirmed
                        ? isCorrectOpt
                          ? 'bg-emerald-500 text-white'
                          : isWrongOpt
                            ? 'bg-red-400 text-white'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                        : isSelected
                          ? 'bg-primary-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-700 text-slate-500',
                    )}>
                      {opt.toUpperCase()}
                    </span>
                    <span className="flex-1 text-sm leading-relaxed pt-0.5">{text}</span>
                    {answer.confirmed && isCorrectOpt && <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />}
                    {answer.confirmed && isWrongOpt   && <XCircle    className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>

            {/* Feedback (training mode or after confirming) */}
            {answer.confirmed && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  'mt-4 p-4 rounded-xl border',
                  isCorrect
                    ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800'
                    : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  {isCorrect
                    ? <CheckCircle className="w-4 h-4 text-emerald-600" />
                    : <XCircle    className="w-4 h-4 text-red-500" />}
                  <span className={cn('text-sm font-bold', isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-600 dark:text-red-400')}>
                    {isCorrect ? '¡Correcto!' : `Incorrecto — la respuesta es ${q.correcta.toUpperCase()}`}
                  </span>
                </div>
                {q.explicacion && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {q.explicacion}
                  </p>
                )}
              </motion.div>
            )}

            {/* Action buttons */}
            <div className="flex justify-between items-center mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button variant="ghost" size="sm" onClick={prev} disabled={currentIdx === 0}>
                <ChevronLeft className="w-4 h-4" /> Anterior
              </Button>

              <div className="flex gap-2">
                {!answer.confirmed ? (
                  <Button
                    variant="primary"
                    onClick={confirm}
                    disabled={!answer.selected}
                  >
                    Confirmar
                  </Button>
                ) : currentIdx < questions.length - 1 ? (
                  <Button variant="primary" onClick={next}>
                    Siguiente <ChevronRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button variant="success" onClick={finish}>
                    <Trophy className="w-4 h-4" /> Ver resultados
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Question navigator (exam mode) */}
      {mode === 'exam' && (
        <div className="flex flex-wrap gap-1.5">
          {questions.map((_, i) => {
            const a = answers[i];
            return (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={cn(
                  'w-8 h-8 rounded-lg text-xs font-bold transition-colors',
                  i === currentIdx
                    ? 'bg-primary-600 text-white'
                    : a.confirmed && a.selected === questions[i].correcta
                      ? 'bg-emerald-500 text-white'
                      : a.confirmed
                        ? 'bg-red-400 text-white'
                        : a.selected
                          ? 'bg-primary-200 dark:bg-primary-800 text-primary-700 dark:text-primary-300'
                          : 'bg-slate-100 dark:bg-slate-700 text-slate-500',
                )}
              >
                {i + 1}
              </button>
            );
          })}
          <Button size="sm" variant="primary" className="ml-auto" onClick={finish}>
            Finalizar examen
          </Button>
        </div>
      )}

      {/* Keyboard hint */}
      <p className="text-xs text-slate-400 text-center">
        Teclas: <kbd className="px-1 py-0.5 bg-slate-100 dark:bg-slate-700 rounded">A</kbd>-<kbd className="px-1 py-0.5 bg-slate-100 dark:bg-slate-700 rounded">D</kbd> seleccionar · <kbd className="px-1 py-0.5 bg-slate-100 dark:bg-slate-700 rounded">Enter</kbd> confirmar/siguiente · <kbd className="px-1 py-0.5 bg-slate-100 dark:bg-slate-700 rounded">←/→</kbd> navegar
      </p>
    </div>
  );
}
