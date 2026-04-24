'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SemanaProgress, FlashcardProgress } from '@/types';

interface Store {
  semanas: Record<number, SemanaProgress>;
  theme: 'light' | 'dark';

  toggleTeoria: (semanaId: number, idx: number) => void;
  toggleProblema: (semanaId: number, idx: number) => void;
  toggleSeccion: (semanaId: number, secId: string) => void;
  updateFlashcards: (semanaId: number, known: number, unknown: number) => void;
  setTheme: (t: 'light' | 'dark') => void;
  resetAll: () => void;
}

function defaultSemana(): SemanaProgress {
  return {
    teoria: {},
    problemas: {},
    secciones: {},
    flashcards: { known: 0, unknown: 0, lastStudied: 0 },
  };
}

function getSemana(state: Store, id: number): SemanaProgress {
  return state.semanas[id] ?? defaultSemana();
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      semanas: {},
      theme: 'light',

      toggleTeoria: (semanaId, idx) =>
        set((s) => {
          const sem = { ...defaultSemana(), ...s.semanas[semanaId] };
          sem.teoria = { ...sem.teoria, [idx]: !sem.teoria[idx] };
          return { semanas: { ...s.semanas, [semanaId]: sem } };
        }),

      toggleProblema: (semanaId, idx) =>
        set((s) => {
          const sem = { ...defaultSemana(), ...s.semanas[semanaId] };
          sem.problemas = { ...sem.problemas, [idx]: !sem.problemas[idx] };
          return { semanas: { ...s.semanas, [semanaId]: sem } };
        }),

      toggleSeccion: (semanaId, secId) =>
        set((s) => {
          const sem = { ...defaultSemana(), ...s.semanas[semanaId] };
          sem.secciones = { ...sem.secciones, [secId]: !sem.secciones[secId] };
          return { semanas: { ...s.semanas, [semanaId]: sem } };
        }),

      updateFlashcards: (semanaId, known, unknown) =>
        set((s) => {
          const sem = { ...defaultSemana(), ...s.semanas[semanaId] };
          sem.flashcards = { known, unknown, lastStudied: Date.now() };
          return { semanas: { ...s.semanas, [semanaId]: sem } };
        }),

      setTheme: (theme) => set({ theme }),

      resetAll: () => set({ semanas: {} }),
    }),
    { name: 'algopath-study-progress' }
  )
);
