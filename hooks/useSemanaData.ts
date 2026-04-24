'use client';

import { useState, useEffect } from 'react';

export interface TeoriaSection {
  id: string;
  titulo: string;
  contenido: string;
  codigo: string | null;
  complejidad: string | null;
}

export interface TeoriaDoc {
  semana: number;
  tipo: 'teoria';
  archivo: string;
  titulo: string;
  resumen: string;
  conceptos_clave: string[];
  secciones: TeoriaSection[];
  complejidades: Record<string, string>;
  formulas_importantes: string[];
  flashcards_extra: { q: string; a: string }[];
  errores_frecuentes: string[];
  aplicaciones: string[];
}

export interface ProblemaDoc {
  semana: number;
  tipo: 'problema';
  archivo: string;
  id: string;
  titulo: string;
  tema: string;
  dificultad: number;
  enunciado: string;
  entrada: string;
  salida: string;
  restricciones: string;
  ejemplo: { input: string | null; output: string | null };
  tags: string[];
  como_reconocerlo: string;
  idea_clave: string;
  estrategia: string[];
  plantilla_codigo: string;
  pistas: string[];
  solucion_codigo: string;
  explicacion: string;
  errores_comunes: string[];
}

export interface SemanaData {
  semana: number;
  teoria: TeoriaDoc[];
  problemas: ProblemaDoc[];
}

export function useSemanaData(semanaId: number) {
  const [data,    setData]    = useState<SemanaData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/api/semanas/${semanaId}`)
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [semanaId]);

  return { data, loading, error };
}

export function useProblemas(semanaId?: number) {
  const [problemas, setProblemas] = useState<ProblemaDoc[]>([]);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    const url = semanaId ? `/api/problemas?semana=${semanaId}` : '/api/problemas';
    fetch(url)
      .then(r => r.json())
      .then(d => { setProblemas(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [semanaId]);

  return { problemas, loading };
}
