'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { generateBFSSteps, generateDFSSteps, UNDIRECTED_GRAPH, DIRECTED_GRAPH } from '@/lib/algorithms/graph';
import { useStepRunner } from '@/hooks/useStepRunner';
import { StepControls } from './StepControls';
import { StepExplanation } from './StepExplanation';
import type { GraphState } from '@/types/visualizer';

const NODE_R = 22;

const COLOR_FILL: Record<string, string> = {
  white: '#e2e8f0',
  gray:  '#f59e0b',
  black: '#6366f1',
};
const COLOR_TEXT: Record<string, string> = {
  white: '#475569',
  gray:  '#fff',
  black: '#fff',
};

function GraphSVG({ state }: { state: GraphState }) {
  const { nodes, edges, nodeColors, activeEdge, current } = state;

  return (
    <svg viewBox="0 40 420 340" width="100%" style={{ maxHeight: 300 }}>
      {/* Edges */}
      {edges.map((e, i) => {
        const from = nodes.find(n => n.id === e.from)!;
        const to   = nodes.find(n => n.id === e.to)!;
        const isActive = activeEdge && ((activeEdge[0]===e.from&&activeEdge[1]===e.to)||(activeEdge[0]===e.to&&activeEdge[1]===e.from&&!e.directed));
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const len = Math.sqrt(dx*dx + dy*dy);
        const ux = dx/len, uy = dy/len;
        const x1 = from.x + ux*NODE_R, y1 = from.y + uy*NODE_R;
        const x2 = to.x   - ux*NODE_R, y2 = to.y   - uy*NODE_R;

        return (
          <g key={i}>
            <motion.line
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={isActive ? '#f59e0b' : '#cbd5e1'}
              strokeWidth={isActive ? 3 : 1.5}
              animate={{ stroke: isActive ? '#f59e0b' : '#cbd5e1', strokeWidth: isActive ? 3 : 1.5 }}
              transition={{ duration: 0.2 }}
            />
            {e.directed && (
              <motion.polygon
                points={`0,-5 10,0 0,5`}
                transform={`translate(${x2},${y2}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})`}
                fill={isActive ? '#f59e0b' : '#cbd5e1'}
                animate={{ fill: isActive ? '#f59e0b' : '#cbd5e1' }}
              />
            )}
            {e.weight !== undefined && (
              <text x={(x1+x2)/2 + 8} y={(y1+y2)/2 - 8} fontSize={10} fill="#94a3b8" fontFamily="monospace">
                {e.weight}
              </text>
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {nodes.map(node => {
        const c    = nodeColors[node.id] ?? 'white';
        const fill = COLOR_FILL[c];
        const text = COLOR_TEXT[c];
        const isCurrent = current === node.id;

        return (
          <g key={node.id}>
            <motion.circle
              cx={node.x} cy={node.y} r={NODE_R}
              fill={fill}
              stroke={isCurrent ? '#7c3aed' : c === 'white' ? '#94a3b8' : 'transparent'}
              strokeWidth={isCurrent ? 3 : 1.5}
              filter={isCurrent ? 'drop-shadow(0 0 8px rgba(124,58,237,0.6))' : undefined}
              animate={{ fill, strokeWidth: isCurrent ? 3 : 1.5 }}
              transition={{ duration: 0.3 }}
            />
            <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="central"
              fill={text} fontSize={13} fontWeight={700} fontFamily="monospace">
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function QueueDisplay({ items, mode, nodes }: { items: number[]; mode: 'queue'|'stack'; nodes: {id:number;label:string}[] }) {
  if (items.length === 0) return null;
  const label = mode === 'queue' ? 'Cola (BFS)' : 'Pila (DFS)';
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold text-slate-400">{label}:</span>
      <div className="flex gap-1">
        {items.map((id, i) => (
          <span key={i} className="text-xs font-mono px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full">
            {nodes.find(n => n.id === id)?.label ?? id}
          </span>
        ))}
      </div>
    </div>
  );
}

interface Props { className?: string }

export function GraphVisualizer({ className }: Props) {
  const [algo,    setAlgo]    = useState<'BFS'|'DFS'>('BFS');
  const [graphType, setGraphType] = useState<'undirected'|'directed'>('undirected');
  const [startId, setStartId] = useState(0);

  const graph = graphType === 'undirected' ? UNDIRECTED_GRAPH : DIRECTED_GRAPH;

  const steps = useMemo(() => {
    return algo === 'BFS'
      ? generateBFSSteps(graph, startId)
      : generateDFSSteps(graph, startId);
  }, [algo, graphType, startId]); // eslint-disable-line

  const ctrl = useStepRunner(steps.length);
  const step = steps[ctrl.stepIdx];
  const s    = step?.state;

  const mode = algo === 'BFS' ? 'queue' : 'stack';

  return (
    <div className={className}>
      {/* Config */}
      <div className="flex flex-wrap gap-3 mb-4 items-center">
        {/* Algorithm */}
        <div className="flex gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
          {(['BFS', 'DFS'] as const).map(a => (
            <button key={a} onClick={() => setAlgo(a)}
              className={`text-xs px-3 py-1.5 rounded-md font-semibold transition-colors ${algo===a ? 'bg-white dark:bg-slate-700 text-primary-600 shadow-sm' : 'text-slate-500'}`}>
              {a}
            </button>
          ))}
        </div>

        {/* Graph type */}
        <div className="flex gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
          {(['undirected','directed'] as const).map(g => (
            <button key={g} onClick={() => { setGraphType(g); setStartId(0); }}
              className={`text-xs px-3 py-1.5 rounded-md transition-colors ${graphType===g ? 'bg-white dark:bg-slate-700 text-primary-600 shadow-sm' : 'text-slate-500'}`}>
              {g==='undirected'?'No dirigido':'Dirigido'}
            </button>
          ))}
        </div>

        {/* Start node */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Nodo inicio:</span>
          <div className="flex gap-1">
            {graph.nodes.map(n => (
              <button key={n.id} onClick={() => setStartId(n.id)}
                className={`w-7 h-7 rounded-full text-xs font-bold transition-colors ${startId===n.id ? 'bg-primary-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Graph SVG */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-3 mb-3 min-h-[280px]">
        {s && <GraphSVG state={s} />}
      </div>

      {/* Color legend */}
      <div className="flex gap-4 mb-3">
        {[
          ['white', 'No visitado'],
          ['gray',  algo==='BFS' ? 'En cola' : 'En recursión'],
          ['black', 'Completado'],
        ].map(([c, label]) => (
          <div key={c} className="flex items-center gap-1.5 text-xs text-slate-500">
            <div className="w-3 h-3 rounded-full border border-slate-300"
              style={{ background: COLOR_FILL[c] }} />
            {label}
          </div>
        ))}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <div className="w-3 h-0.5 bg-amber-400" />
          Arista activa
        </div>
      </div>

      {/* Queue/Stack display */}
      {s && <QueueDisplay items={s.queue} mode={mode} nodes={graph.nodes} />}

      {/* Distances (BFS) */}
      {s?.distances && algo === 'BFS' && (
        <div className="flex flex-wrap gap-1.5 mt-2 mb-3">
          <span className="text-xs font-semibold text-slate-400">dist[]:</span>
          {graph.nodes.map(n => (
            <span key={n.id} className="text-xs font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300">
              {n.label}={s.distances![n.id]===Infinity?'∞':s.distances![n.id]}
            </span>
          ))}
        </div>
      )}

      <StepExplanation title={step?.title??''} description={step?.description??''} code={step?.code} stepIdx={ctrl.stepIdx} className="my-3" />
      <StepControls {...ctrl} />
    </div>
  );
}
