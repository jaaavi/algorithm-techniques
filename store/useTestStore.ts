'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface QuestionResult {
  answered:   boolean;
  correct:    boolean;
  selected:   string;
  seenAt:     number;
}

export interface TestSession {
  semana:    number;
  tipo:      string;
  date:      number;
  total:     number;
  correct:   number;
  durationMs: number;
}

interface TestStore {
  // Per-question history: questionId → list of results (last 5)
  history: Record<string, QuestionResult[]>;

  // Completed sessions
  sessions: TestSession[];

  // Actions
  recordAnswer: (questionId: string, selected: string, correct: boolean) => void;
  addSession:   (session: TestSession) => void;
  resetSemana:  (semana: number) => void;
  resetAll:     () => void;
}

export const useTestStore = create<TestStore>()(
  persist(
    (set) => ({
      history:  {},
      sessions: [],

      recordAnswer: (questionId, selected, correct) =>
        set((s) => {
          const prev   = s.history[questionId] ?? [];
          const entry: QuestionResult = { answered: true, correct, selected, seenAt: Date.now() };
          return {
            history: {
              ...s.history,
              [questionId]: [...prev.slice(-4), entry], // keep last 5
            },
          };
        }),

      addSession: (session) =>
        set((s) => ({ sessions: [...s.sessions.slice(-99), session] })),

      resetSemana: (semana) =>
        set((s) => {
          const newHistory = { ...s.history };
          Object.keys(newHistory).forEach(id => {
            if (id.startsWith(`semana${semana}_`)) delete newHistory[id];
          });
          return {
            history:  newHistory,
            sessions: s.sessions.filter(sess => sess.semana !== semana),
          };
        }),

      resetAll: () => set({ history: {}, sessions: [] }),
    }),
    { name: 'algopath-test-progress' }
  )
);

// ── Selectors ─────────────────────────────────────────────────────────────

export function getQuestionStats(history: Record<string, QuestionResult[]>, questionId: string) {
  const results = history[questionId] ?? [];
  const total   = results.length;
  const correct = results.filter(r => r.correct).length;
  const lastSeen = results.at(-1)?.seenAt ?? null;
  return { total, correct, wrong: total - correct, lastSeen, neverSeen: total === 0 };
}

export function getSemanaTestStats(
  history:   Record<string, QuestionResult[]>,
  questions: { id: string }[],
) {
  const stats = questions.map(q => getQuestionStats(history, q.id));
  const seen      = stats.filter(s => !s.neverSeen).length;
  const total     = questions.length;
  const totalOk   = stats.reduce((a, s) => a + s.correct, 0);
  const totalTries = stats.reduce((a, s) => a + s.total, 0);
  const accuracy  = totalTries > 0 ? Math.round((totalOk / totalTries) * 100) : 0;
  const failed    = stats.filter(s => !s.neverSeen && s.correct < s.total).length;
  return { seen, total, accuracy, failed, totalTries };
}
