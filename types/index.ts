export interface SemanaFlashcard {
  q: string;
  a: string;
}

export interface SemanaItem {
  n: string;
  f: string;
}

export interface LeccionSeccion {
  id: string;
  titulo: string;
  html: string;
}

export interface Semana {
  id: number;
  folder: string;
  titulo: string;
  sub: string;
  emoji: string;
  color: string;
  bg: string;
  teoria: SemanaItem[];
  problemas: SemanaItem[];
  flashcards: SemanaFlashcard[];
  secciones: LeccionSeccion[];
}

export interface FlashcardProgress {
  known: number;
  unknown: number;
  lastStudied: number;
}

export interface ItemProgress {
  done: boolean;
}

export interface SemanaProgress {
  teoria: Record<number, boolean>;
  problemas: Record<number, boolean>;
  secciones: Record<string, boolean>;
  flashcards: FlashcardProgress;
}

export interface AppState {
  semanas: Record<number, SemanaProgress>;
  theme: 'light' | 'dark';
}
