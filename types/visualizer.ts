// ── Core types shared across all visualizers ────────────────────────────────

export type NodeColor =
  | 'default'       // white / normal
  | 'active'        // currently being examined (blue)
  | 'new'           // newly inserted (emerald)
  | 'imbalanced'    // violates invariant (red)
  | 'rotating'      // involved in a rotation / swap (amber)
  | 'visited'       // already processed (violet)
  | 'inQueue'       // in BFS queue or DFS stack (orange)
  | 'done';         // finalized (emerald dark)

export interface AlgorithmStep<S = unknown> {
  title: string;
  description: string;
  code?: string;          // pseudocode line highlighted
  state: S;
}

// ── AVL ─────────────────────────────────────────────────────────────────────

export interface AVLNode {
  key: number;
  height: number;
  left: AVLNode | null;
  right: AVLNode | null;
}

export interface AVLState {
  root: AVLNode | null;
  colors: Record<number, NodeColor>;
  newNode: number | null;
}

export type AVLStep = AlgorithmStep<AVLState>;

// ── Heap ─────────────────────────────────────────────────────────────────────

export interface HeapState {
  heap: number[];           // 1-indexed array (heap[0] unused)
  size: number;
  colors: Record<number, NodeColor>;  // index → color
  comparing: [number, number] | null; // pair being compared
  swapping: [number, number] | null;  // pair being swapped
}

export type HeapStep = AlgorithmStep<HeapState>;

// ── Graph ────────────────────────────────────────────────────────────────────

export interface GraphNode {
  id: number;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  from: number;
  to: number;
  directed?: boolean;
  weight?: number;
}

export type TraversalColor = 'white' | 'gray' | 'black';

export interface GraphState {
  nodes: GraphNode[];
  edges: GraphEdge[];
  nodeColors: Record<number, TraversalColor>;
  activeEdge: [number, number] | null;
  queue: number[];          // BFS queue or DFS stack (node IDs)
  distances?: Record<number, number>;
  parents?: Record<number, number | null>;
  current: number | null;
}

export type GraphStep = AlgorithmStep<GraphState>;

// ── Union-Find ───────────────────────────────────────────────────────────────

export interface UFState {
  parent: number[];
  rank: number[];
  size: number;
  colors: Record<number, NodeColor>;
  activeNodes: [number, number] | null;
}

export type UFStep = AlgorithmStep<UFState>;

// ── DP Table ─────────────────────────────────────────────────────────────────

export interface DPState {
  table: (number | null)[];
  current: number | null;
  filled: Set<number>;
  coins: number[];
  target: number;
}

export type DPStep = AlgorithmStep<DPState>;
