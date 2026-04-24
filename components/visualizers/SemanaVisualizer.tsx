'use client';

import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

// Lazy load to avoid SSR issues with SVG animations
const AVLVisualizer   = dynamic(() => import('./AVLVisualizer').then(m => ({ default: m.AVLVisualizer })), { ssr: false, loading: () => <VisualizerLoader /> });
const HeapVisualizer  = dynamic(() => import('./HeapVisualizer').then(m => ({ default: m.HeapVisualizer })), { ssr: false, loading: () => <VisualizerLoader /> });
const GraphVisualizer = dynamic(() => import('./GraphVisualizer').then(m => ({ default: m.GraphVisualizer })), { ssr: false, loading: () => <VisualizerLoader /> });

function VisualizerLoader() {
  return (
    <div className="flex items-center justify-center h-40 gap-2 text-slate-400">
      <Loader2 className="w-5 h-5 animate-spin" />
      <span className="text-sm">Cargando visualizador…</span>
    </div>
  );
}

interface Props {
  semanaId:  number;
  className?: string;
}

// Semana → description + component
const SEMANA_VISUALIZER: Record<number, {
  label:       string;
  description: string;
  component:   React.ComponentType<{ className?: string }>;
}> = {
  1: {
    label:       'Árbol AVL — Inserción y rotaciones',
    description: 'Inserta nodos y observa cómo el árbol AVL se reequilibra automáticamente mediante rotaciones simples y dobles.',
    component: AVLVisualizer,
  },
  2: {
    label:       'Min-Heap — Swim y Sink',
    description: 'Visualiza cómo se insertan elementos en un min-heap (swim hacia arriba) y cómo se extrae el mínimo (sink hacia abajo).',
    component: HeapVisualizer,
  },
  3: {
    label:       'Heapsort — Heap con IndexPQ',
    description: 'Explora las operaciones de Heapsort: construcción del max-heap y la fase de ordenación. Cambia la vista entre array y árbol.',
    component: HeapVisualizer,
  },
  4: {
    label:       'Grafos no dirigidos — BFS y DFS',
    description: 'Recorre el grafo con BFS (nivel a nivel) o DFS (en profundidad). Observa cómo se colorean los nodos BLANCO → GRIS → NEGRO.',
    component: GraphVisualizer,
  },
  5: {
    label:       'Grafos dirigidos — Orden topológico y ciclos',
    description: 'Explora dígrafos con DFS. Detecta back-edges (ciclos) y observa el orden en que los nodos se cierran (base del orden topológico).',
    component: GraphVisualizer,
  },
  6: {
    label:       'Union-Find y ARM — Kruskal paso a paso',
    description: 'Visualiza cómo Union-Find agrupa componentes y cómo Kruskal construye el Árbol de Recubrimiento Mínimo ordenando aristas.',
    component: GraphVisualizer,
  },
  7: {
    label:       'Dijkstra — Caminos mínimos',
    description: 'Observa cómo Dijkstra extrae el nodo de menor distancia y relaja aristas actualización a actualización.',
    component: GraphVisualizer,
  },
  8: {
    label:       'Greedy I — Selección de actividades',
    description: 'Visualiza el algoritmo greedy de selección de actividades: ordena por fin y selecciona las compatibles.',
    component: GraphVisualizer,
  },
  9: {
    label:       'Greedy II — SPT y Deadline scheduling',
    description: 'Observa la regla SPT ordenando trabajos por tiempo de proceso para minimizar el tiempo total en el sistema.',
    component: HeapVisualizer,
  },
  10: {
    label:       'Programación Dinámica — Relleno de tabla',
    description: 'Visualiza cómo se rellena la tabla DP para el problema del cambio de monedas, mostrando la recurrencia en acción.',
    component: HeapVisualizer,
  },
};

export function SemanaVisualizer({ semanaId, className }: Props) {
  const config = SEMANA_VISUALIZER[semanaId];
  if (!config) return null;

  const Component = config.component;

  return (
    <div className={className}>
      <div className="mb-4 p-4 bg-gradient-to-r from-primary-50 to-violet-50 dark:from-primary-900/20 dark:to-violet-900/20 rounded-xl border border-primary-200 dark:border-primary-800">
        <div className="font-bold text-sm text-primary-700 dark:text-primary-300 mb-1">
          {config.label}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {config.description}
        </p>
      </div>
      <Component className="w-full" />
    </div>
  );
}
