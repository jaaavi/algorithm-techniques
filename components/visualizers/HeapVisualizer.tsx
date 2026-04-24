'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateHeapSteps, computeHeapLayout } from '@/lib/algorithms/heap';
import { useStepRunner } from '@/hooks/useStepRunner';
import { StepControls } from './StepControls';
import { StepExplanation } from './StepExplanation';
import type { NodeColor } from '@/types/visualizer';

const PRESETS: Record<string, number[]> = {
  'Básico':    [4, 8, 2, 9, 1],
  'Con extract': [5, 3, 8, 1, 7, 2, 6],
  'Ordenado':  [1, 2, 3, 4, 5, 6],
  'Inverso':   [6, 5, 4, 3, 2, 1],
};

const NODE_R = 22;

const FILL: Record<NodeColor, string> = {
  default:    '#6366f1',
  active:     '#7c3aed',
  new:        '#10b981',
  imbalanced: '#ef4444',
  rotating:   '#f59e0b',
  visited:    '#8b5cf6',
  inQueue:    '#f97316',
  done:       '#059669',
};

function ArrayView({
  heap, size, colors, comparing, swapping,
}: { heap: number[]; size: number; colors: Record<number,NodeColor>; comparing:[number,number]|null; swapping:[number,number]|null }) {
  return (
    <div className="flex items-end gap-1 justify-center flex-wrap">
      {/* Index label row */}
      <div className="w-full flex gap-1 justify-center mb-0.5">
        <div className="w-8" /> {/* spacer for idx 0 */}
        {Array.from({ length: size }, (_, i) => (
          <div key={i+1} className="w-10 text-center text-[10px] text-slate-400 font-mono">{i+1}</div>
        ))}
      </div>
      {/* Cells */}
      <div className="flex gap-1 items-center">
        <div className="w-8 text-center text-[10px] text-slate-300 font-mono">-</div>
        {Array.from({ length: size }, (_, i) => {
          const idx = i + 1;
          const val = heap[idx];
          const isSwapping  = swapping  && (swapping[0] === idx  || swapping[1] === idx);
          const isComparing = comparing && (comparing[0] === idx || comparing[1] === idx);
          const fill = isSwapping  ? FILL['rotating']
                     : isComparing ? FILL['active']
                     : FILL[colors[idx] ?? 'default'];
          return (
            <motion.div
              key={idx}
              layout
              animate={{ backgroundColor: fill }}
              transition={{ duration: 0.3 }}
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm font-mono shadow-sm"
              style={{ backgroundColor: fill }}
            >
              {val}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function HeapTreeSVG({
  heap, size, colors, comparing, swapping,
}: { heap: number[]; size: number; colors: Record<number,NodeColor>; comparing:[number,number]|null; swapping:[number,number]|null }) {
  const layouts = useMemo(() => computeHeapLayout(heap, size), [heap, size]);

  if (size === 0) return (
    <div className="flex items-center justify-center h-24 text-slate-400 text-sm italic">Heap vacío</div>
  );

  const edges: { x1:number;y1:number;x2:number;y2:number;key:string }[] = [];
  for (let i = 2; i <= size; i++) {
    const p = Math.floor(i / 2);
    const child  = layouts.find(l => l.index === i);
    const parent = layouts.find(l => l.index === p);
    if (child && parent) edges.push({ x1:parent.x, y1:parent.y, x2:child.x, y2:child.y, key:`${p}-${i}` });
  }

  const minX = Math.min(...layouts.map(l => l.x)) - NODE_R - 10;
  const maxX = Math.max(...layouts.map(l => l.x)) + NODE_R + 10;
  const maxY = Math.max(...layouts.map(l => l.y)) + NODE_R + 10;
  const width = maxX - minX;

  return (
    <svg viewBox={`${minX} ${-NODE_R - 10} ${width} ${maxY + NODE_R * 2}`} width="100%" style={{ maxHeight: 200 }}>
      {edges.map(e => (
        <line key={e.key} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#cbd5e1" strokeWidth={1.5} />
      ))}
      {layouts.map(({ index, value, x, y }) => {
        const isSwapping  = swapping  && (swapping[0]  === index || swapping[1]  === index);
        const isComparing = comparing && (comparing[0] === index || comparing[1] === index);
        const fill = isSwapping  ? FILL['rotating']
                   : isComparing ? FILL['active']
                   : FILL[colors[index] ?? 'default'];
        return (
          <motion.g key={index} animate={{ x, y }} initial={false} transition={{ type:'spring', stiffness:220, damping:22 }}>
            <circle r={NODE_R} fill={fill} stroke="rgba(0,0,0,.15)" strokeWidth={1.5} />
            <text textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={12} fontWeight={700} fontFamily="monospace">
              {value}
            </text>
            <text y={-NODE_R - 3} textAnchor="middle" fill="#94a3b8" fontSize={9} fontFamily="monospace">{index}</text>
          </motion.g>
        );
      })}
    </svg>
  );
}

interface Props { className?: string }

export function HeapVisualizer({ className }: Props) {
  const [preset, setPreset] = useState('Con extract');
  const [values, setValues] = useState<number[]>(PRESETS['Con extract']);
  const [custom, setCustom] = useState('');
  const [view,   setView]   = useState<'both' | 'array' | 'tree'>('both');

  const steps = useMemo(() => generateHeapSteps(values), [values]);
  const ctrl  = useStepRunner(steps.length);
  const step  = steps[ctrl.stepIdx];
  const s     = step?.state;

  function applyPreset(name: string) {
    setPreset(name);
    setValues(PRESETS[name]);
    setCustom('');
  }

  function applyCustom() {
    const nums = custom.split(/[\s,]+/).filter(Boolean).map(Number);
    if (!nums.some(isNaN) && nums.length > 0) { setValues(nums); setPreset(''); setCustom(''); }
  }

  return (
    <div className={className}>
      {/* Config row */}
      <div className="flex flex-wrap gap-2 mb-4 items-center">
        {Object.keys(PRESETS).map(p => (
          <button key={p} onClick={() => applyPreset(p)}
            className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${preset === p ? 'bg-primary-600 text-white border-primary-600' : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-primary-400'}`}>
            {p}
          </button>
        ))}
        <div className="flex gap-1">
          <input type="text" placeholder="Ej: 4, 8, 2, 9" value={custom} onChange={e => setCustom(e.target.value)} onKeyDown={e => e.key==='Enter'&&applyCustom()}
            className="text-xs px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-600 bg-transparent focus:outline-none focus:border-primary-500 w-36" />
          <button onClick={applyCustom} className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 transition-colors">→</button>
        </div>
        {/* View toggle */}
        <div className="ml-auto flex gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
          {(['both','array','tree'] as const).map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`text-xs px-2.5 py-1 rounded-md transition-colors ${view===v ? 'bg-white dark:bg-slate-700 shadow-sm text-primary-600' : 'text-slate-500'}`}>
              {v==='both'?'Ambas':v==='array'?'Array':'Árbol'}
            </button>
          ))}
        </div>
      </div>

      {/* Visualizations */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4 mb-4 space-y-4 min-h-[180px]">
        {s && (
          <>
            {(view === 'both' || view === 'array') && (
              <div>
                <div className="text-xs font-semibold text-slate-400 mb-2">Array (1-indexado)</div>
                <ArrayView heap={s.heap} size={s.size} colors={s.colors} comparing={s.comparing} swapping={s.swapping} />
              </div>
            )}
            {(view === 'both' || view === 'tree') && (
              <div>
                <div className="text-xs font-semibold text-slate-400 mb-2">Árbol binario completo</div>
                <HeapTreeSVG heap={s.heap} size={s.size} colors={s.colors} comparing={s.comparing} swapping={s.swapping} />
              </div>
            )}
          </>
        )}
      </div>

      {/* Stats badges */}
      {s && (
        <div className="flex gap-2 mb-3">
          <span className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 font-mono">
            Tamaño: <strong>{s.size}</strong>
          </span>
          {s.size > 0 && (
            <span className="text-xs px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-full text-emerald-700 dark:text-emerald-300 font-mono">
              Mínimo: <strong>{s.heap[1]}</strong>
            </span>
          )}
          {s.comparing && (
            <span className="text-xs px-2.5 py-1 bg-violet-50 dark:bg-violet-900/20 rounded-full text-violet-600 dark:text-violet-300">
              Comparando pos {s.comparing[0]} vs {s.comparing[1]}
            </span>
          )}
        </div>
      )}

      <StepExplanation title={step?.title??''} description={step?.description??''} code={step?.code} stepIdx={ctrl.stepIdx} className="mb-3" />
      <StepControls {...ctrl} />
    </div>
  );
}
