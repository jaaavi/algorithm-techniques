'use client';

import { useState, useEffect, useCallback } from 'react';

export interface TestQuestion {
  id:              string;
  semana:          number;
  tipo:            string;
  tema:            string;
  pregunta:        string;
  opciones:        Record<string, string>;
  correcta:        string;
  explicacion:     string;
  fuente:          string;
  revision_manual?: boolean;
}

export function useTests(semanaId?: number) {
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    const url = semanaId ? `/api/tests/${semanaId}` : '/api/tests';
    fetch(url)
      .then(r => r.json())
      .then((d: TestQuestion[]) => {
        setQuestions(d);
        setLoading(false);
      })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [semanaId]);

  useEffect(() => { load(); }, [load]);

  return { questions, loading, error, reload: load };
}
