'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateAVLSteps, computeLayout, computeEdges } from '@/lib/algorithms/avl';
import { useStepRunner } from '@/hooks/useStepRunner';
import { StepControls } from './StepControls';
import { StepExplanation } from './StepExplanation';
import type { NodeColor, AVLNode } from '@/types/visualizer';

const PRESETS: Record<string, number[]> = {
  'Rotación LL':   [5, 3, 1],
  'Rotación RR':   [1, 3, 5],
  'Rotación LR':   [5, 1, 3],
  'Rotación RL':   [1, 5, 3],
  'Árbol completo': [5, 3, 7, 1, 4, 6, 8, 9, 2],
};

const NODE_R = 22;

const COLOR_MAP: Record<NodeColor, { fill: string; stroke: string; text: string }> = {
  default:    { fill: '#6366f1', stroke: '#4338ca', text: '#fff' },
  active:     { fill: '#7c3aed', stroke: '#5b21b6', text: '#fff' },
  new:        { fill: '#10b981', stroke: '#059669', text: '#fff' },
  imbalanced: { fill: '#ef4444', stroke: '#dc2626', text: '#fff' },
  rotating:   { fill: '#f59e0b', stroke: '#d97706', text: '#fff' },
  visited:    { fill: '#8b5cf6', stroke: '#7c3aed', text: '#fff' },
  inQueue:    { fill: '#f97316', stroke: '#ea580c', text: '#fff' },
  done:       { fill: '#059669', stroke: '#047857', text: '#fff' },
};

function FELabel({ fe }: { fe: number }) {
  const color = fe === 0 ? '#94a3b8' : Math.abs(fe) === 1 ? '#f59e0b' : '#ef4444';
  return <tspan fill={color} fontSize={10} fontWeight={700}>[{fe>0?'+':''}{fe}]</tspan>;
}

function AVLTreeSVG({ root, colors, newNode }: { root: AVLNode | null; colors: Record<number, NodeColor>; newNode: number | null }) {
  const layouts = useMemo(() => computeLayout(root), [root]);
  const layoutMap = useMemo(() => new Map(layouts.map(l => [l.key, l])), [layouts]);
  const edges = useMemo(() => computeEdges(root, layoutMap), [root, layoutMap]);

  if (layouts.length === 0) {
    return (
      <div className="flex items-center justify-center h-40 text-slate-400 text-sm italic">
        Árbol vacío
      </div>
    );
  }

  const minX = Math.min(...layouts.map(l => l.x)) - NODE_R - 10;
  const maxX = Math.max(...layouts.map(l => l.x)) + NODE_R + 10;
  const maxY = Math.max(...layouts.map(l => l.y)) + NODE_R + 30;
  const width  = maxX - minX;
  const height = maxY + NODE_R;
  const offsetX = -minX;

  return (
    <svg
      viewBox={`${minX} -${NODE_R + 10} ${width} ${height + NODE_R}`}
      width="100%"
      style={{ maxHeight: 320, overflow: 'visible' }}
    >
      {/* Edges */}
      <AnimatePresence>
        {edges.map(e => (
          <motion.line
            key={`${e.fromKey}-${e.toKey}`}
            x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
            stroke="#cbd5e1"
            strokeWidth={2}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        ))}
      </AnimatePresence>

      {/* Nodes */}
      <AnimatePresence>
        {layouts.map(({ key, x, y, fe }) => {
          const col = COLOR_MAP[colors[key] ?? 'default'];
          return (
            <motion.g
              key={key}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1, x, y }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            >
              <circle
                r={NODE_R}
                fill={col.fill}
                stroke={col.stroke}
                strokeWidth={key === newNode ? 3 : 2}
                filter={key === newNode ? 'drop-shadow(0 0 6px rgba(16,185,129,0.6))' : undefined}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fill={col.text}
                fontSize={13}
                fontWeight={700}
                fontFamily="monospace"
              >
                {key}
              </text>
              <text
                y={-NODE_R - 4}
                textAnchor="middle"
                fontSize={9}
                fill="#94a3b8"
                fontFamily="monospace"
              >
                <FELabel fe={fe} />
              </text>
            </motion.g>
          );
        })}
      </AnimatePresence>
    </svg>
  );
}

interface Props { className?: string }

export function AVLVisualizer({ className }: Props) {
  const [preset,  setPreset]  = useState('Árbol completo');
  const [custom,  setCustom]  = useState('');
  const [keys,    setKeys]    = useState<number[]>(PRESETS['Árbol completo']);
  const [inputErr, setInputErr] = useState('');

  const { steps } = useMemo(() => generateAVLSteps(keys), [keys]);
  const ctrl = useStepRunner(steps.length);
  const step = steps[ctrl.stepIdx];

  function applyPreset(name: string) {
    setPreset(name);
    setKeys(PRESETS[name]);
    setCustom('');
    setInputErr('');
  }

  function applyCustom() {
    try {
      const nums = custom.split(/[\s,]+/).filter(Boolean).map(Number);
      if (nums.some(isNaN) || nums.length === 0) throw new Error();
      setKeys(nums);
      setPreset('');
      setInputErr('');
    } catch {
      setInputErr('Ingresa números separados por coma o espacio');
    }
  }

  return (
    <div className={className}>
      {/* Config */}
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.keys(PRESETS).map(p => (
          <button
            key={p}
            onClick={() => applyPreset(p)}
            className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
              preset === p
                ? 'bg-primary-600 text-white border-primary-600'
                : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-primary-400'
            }`}
          >
            {p}
          </button>
        ))}
        <div className="flex gap-1 flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Ej: 4, 2, 6, 1, 3, 5"
            value={custom}
            onChange={e => setCustom(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && applyCustom()}
            className="flex-1 text-xs px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-600 bg-transparent focus:outline-none focus:border-primary-500"
          />
          <button onClick={applyCustom} className="text-xs px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
            →
          </button>
        </div>
        {inputErr && <p className="text-xs text-red-500 w-full">{inputErr}</p>}
      </div>

      {/* Secuencia */}
      <div className="flex gap-1 flex-wrap mb-4">
        {keys.map((k, i) => (
          <span key={i} className="text-xs font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300">
            {k}
          </span>
        ))}
      </div>

      {/* SVG */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4 mb-4 min-h-[240px] flex items-center justify-center overflow-hidden">
        <AVLTreeSVG
          root={step?.state.root ?? null}
          colors={step?.state.colors ?? {}}
          newNode={step?.state.newNode ?? null}
        />
      </div>

      {/* Step explanation */}
      <StepExplanation
        title={step?.title ?? ''}
        description={step?.description ?? ''}
        code={step?.code}
        stepIdx={ctrl.stepIdx}
        className="mb-3"
      />

      {/* Controls */}
      <StepControls {...ctrl} />

      {/* Legend */}
      <div className="mt-3 flex flex-wrap gap-3">
        {([
          ['default',    'Nodo normal'],
          ['active',     'Comparando'],
          ['new',        'Insertado'],
          ['imbalanced', 'Desequilibrado'],
          ['rotating',   'En rotación'],
          ['done',       'Finalizado'],
        ] as [NodeColor, string][]).map(([c, label]) => (
          <div key={c} className="flex items-center gap-1.5 text-xs text-slate-500">
            <div className="w-3 h-3 rounded-full" style={{ background: COLOR_MAP[c].fill }} />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
