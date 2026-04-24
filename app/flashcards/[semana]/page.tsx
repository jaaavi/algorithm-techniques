'use client';

import { useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { SEMANAS } from '@/data/curriculum';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ChevronLeft, CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';

type CardState = 'front' | 'back';
type CardResult = 'known' | 'unknown' | null;

export default function FlashcardSessionPage() {
  const { semana: semanaParam } = useParams<{ semana: string }>();
  const semanaId = parseInt(semanaParam, 10);
  const semana   = SEMANAS.find((s) => s.id === semanaId);
  const { updateFlashcards } = useStore();

  const [cardIdx,   setCardIdx]   = useState(0);
  const [flipped,   setFlipped]   = useState(false);
  const [results,   setResults]   = useState<CardResult[]>([]);
  const [finished,  setFinished]  = useState(false);

  const flip      = useCallback(() => setFlipped((f) => !f), []);

  const answer = useCallback((result: 'known' | 'unknown') => {
    if (!semana) return;
    const newResults = [...results, result];
    setResults(newResults);

    if (cardIdx + 1 >= semana.flashcards.length) {
      const known   = newResults.filter((r) => r === 'known').length;
      const unknown = newResults.filter((r) => r === 'unknown').length;
      updateFlashcards(semanaId, known, unknown);
      setFinished(true);
    } else {
      setCardIdx((i) => i + 1);
      setFlipped(false);
    }
  }, [cardIdx, results, semana, semanaId, updateFlashcards]);

  const restart = useCallback(() => {
    setCardIdx(0);
    setFlipped(false);
    setResults([]);
    setFinished(false);
  }, []);

  if (!semana) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-500">Semana no encontrada.</p>
        <Link href="/flashcards" className="text-primary-600 hover:underline mt-2 block">← Volver</Link>
      </div>
    );
  }

  const card  = semana.flashcards[cardIdx];
  const total = semana.flashcards.length;
  const known = results.filter((r) => r === 'known').length;
  const pct   = total > 0 ? Math.round((cardIdx / total) * 100) : 0;

  if (finished) {
    const knownFinal   = results.filter((r) => r === 'known').length;
    const unknownFinal = results.filter((r) => r === 'unknown').length;
    const scorePct     = Math.round((knownFinal / total) * 100);

    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center mx-auto">
          <Trophy className="w-10 h-10 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-black">¡Sesión completada!</h2>
          <p className="text-slate-500 mt-1">{semana.titulo} — {total} flashcards</p>
        </div>

        <div className="flex justify-center gap-6">
          <div className="text-center">
            <div className="text-3xl font-black text-emerald-600">{knownFinal}</div>
            <div className="text-sm text-slate-500">Conocidas ✓</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-red-500">{unknownFinal}</div>
            <div className="text-sm text-slate-500">A repasar ✗</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-primary-600">{scorePct}%</div>
            <div className="text-sm text-slate-500">Puntuación</div>
          </div>
        </div>

        <ProgressBar value={scorePct} color={scorePct >= 70 ? 'green' : scorePct >= 40 ? 'orange' : 'red'} />

        <div className="flex justify-center gap-3">
          <Button variant="outline" onClick={restart}>
            <RotateCcw className="w-4 h-4" /> Repetir
          </Button>
          <Link href="/flashcards">
            <Button variant="primary">Ver todas las semanas</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <Link href="/flashcards" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-primary-600 mb-3 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Todas las semanas
        </Link>
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: semana.bg }}
          >
            {semana.emoji}
          </div>
          <div>
            <div className="font-bold">{semana.titulo}</div>
            <div className="text-sm text-slate-500">Tarjeta {cardIdx + 1} de {total}</div>
          </div>
          <div className="ml-auto text-sm font-semibold text-emerald-600">
            {known} ✓
          </div>
        </div>
        <ProgressBar value={pct} color="blue" />
      </div>

      {/* Flashcard */}
      <div
        className={`relative w-full cursor-pointer select-none mb-6`}
        style={{ perspective: '1200px', minHeight: '240px' }}
        onClick={flip}
      >
        <div
          className="w-full transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            minHeight: '240px',
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 backface-hidden rounded-2xl flex flex-col items-center justify-center p-8 text-center text-white shadow-xl"
            style={{
              background: semana.bg,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            <div className="text-xs font-bold uppercase tracking-widest opacity-60 mb-4">Pregunta</div>
            <p className="text-lg font-semibold leading-relaxed">{card.q}</p>
            <div className="text-xs opacity-40 mt-6">Toca para ver la respuesta</div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 backface-hidden rounded-2xl flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-800 border-2 border-primary-300 dark:border-primary-700 shadow-xl"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="text-xs font-bold uppercase tracking-widest text-primary-600 mb-4">Respuesta</div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{card.a}</p>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      {flipped && (
        <div className="flex justify-center gap-4">
          <Button
            variant="danger"
            size="lg"
            onClick={() => answer('unknown')}
            className="flex-1 max-w-[180px]"
          >
            <XCircle className="w-5 h-5" />
            A repasar
          </Button>
          <Button
            variant="success"
            size="lg"
            onClick={() => answer('known')}
            className="flex-1 max-w-[180px]"
          >
            <CheckCircle className="w-5 h-5" />
            Lo sé
          </Button>
        </div>
      )}

      {!flipped && (
        <div className="text-center">
          <Button variant="primary" size="lg" onClick={flip}>
            Revelar respuesta
          </Button>
        </div>
      )}

      {/* Progress indicators */}
      <div className="flex justify-center gap-1.5 mt-6 flex-wrap">
        {semana.flashcards.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all ${
              i < results.length
                ? results[i] === 'known'
                  ? 'bg-emerald-500'
                  : 'bg-red-400'
                : i === cardIdx
                  ? 'bg-primary-500'
                  : 'bg-slate-200 dark:bg-slate-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
