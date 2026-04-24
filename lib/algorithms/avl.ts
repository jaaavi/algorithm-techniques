import type { AVLNode, AVLState, AVLStep, NodeColor } from '@/types/visualizer';

// ── Utilities ────────────────────────────────────────────────────────────────

function h(n: AVLNode | null): number { return n ? n.height : -1; }
function fe(n: AVLNode): number { return h(n.right) - h(n.left); }
function updateH(n: AVLNode): void { n.height = 1 + Math.max(h(n.left), h(n.right)); }

function deepClone(n: AVLNode | null): AVLNode | null {
  if (!n) return null;
  return { key: n.key, height: n.height, left: deepClone(n.left), right: deepClone(n.right) };
}

function snapshot(root: AVLNode | null, colors: Record<number, NodeColor>, newNode: number | null): AVLState {
  return { root: deepClone(root), colors: { ...colors }, newNode };
}

// ── Rotations ────────────────────────────────────────────────────────────────

function rotateRight(y: AVLNode): AVLNode {
  const x = y.left!;
  y.left = x.right;
  x.right = y;
  updateH(y); updateH(x);
  return x;
}

function rotateLeft(x: AVLNode): AVLNode {
  const y = x.right!;
  x.right = y.left;
  y.left = x;
  updateH(x); updateH(y);
  return y;
}

// ── Step-generating insertion ─────────────────────────────────────────────────

function insertStep(
  node: AVLNode | null,
  key: number,
  steps: AVLStep[],
  colors: Record<number, NodeColor>,
  root: () => AVLNode | null,
): AVLNode {
  if (!node) {
    const newNode: AVLNode = { key, height: 0, left: null, right: null };
    colors[key] = 'new';
    steps.push({
      title: `Insertar ${key}`,
      description: `Posición encontrada. Se inserta el nodo ${key} como hoja.`,
      state: snapshot(root(), colors, key),
    });
    return newNode;
  }

  const prevColor = colors[node.key];
  colors[node.key] = 'active';
  steps.push({
    title: `Comparar ${key} con ${node.key}`,
    description: key < node.key
      ? `${key} < ${node.key} → ir al subárbol izquierdo.`
      : `${key} > ${node.key} → ir al subárbol derecho.`,
    state: snapshot(root(), colors, null),
  });
  colors[node.key] = prevColor ?? 'default';

  if (key < node.key) {
    node.left = insertStep(node.left, key, steps, colors, root);
  } else if (key > node.key) {
    node.right = insertStep(node.right, key, steps, colors, root);
  } else {
    steps.push({
      title: 'Clave duplicada',
      description: `El nodo ${key} ya existe en el árbol. No se inserta.`,
      state: snapshot(root(), colors, null),
    });
    return node;
  }

  updateH(node);
  const f = fe(node);

  if (Math.abs(f) <= 1) {
    colors[node.key] = 'default';
    return node;
  }

  // Imbalance detected
  colors[node.key] = 'imbalanced';
  steps.push({
    title: `Nodo ${node.key} desequilibrado`,
    description: `FE(${node.key}) = ${f} → necesita rotación.`,
    state: snapshot(root(), colors, key),
    code: `if |FE(${node.key})| > 1: reequilibrar`,
  });

  let result: AVLNode;

  if (f === -2) {
    // Left subtree is 2 taller. fe = h(right) - h(left), so f=-2 means left is heavy.
    if (fe(node.left!) <= 0) {
      // LL: left child is balanced or left-heavy → single right rotation
      colors[node.left!.key] = 'rotating';
      steps.push({
        title: 'Rotación LL → giro simple a la derecha',
        description: `FE(${node.key})=-2, FE(${node.left!.key})≤0. Desequilibrio izq-izq. El hijo izquierdo sube, el padre baja a la derecha.`,
        state: snapshot(root(), colors, key),
        code: 'return rotarDerecha(nodo)',
      });
      result = rotateRight(node);
    } else {
      // LR: left child is right-heavy (fe > 0) → node.left.right is guaranteed non-null
      const innerKey = node.left!.right?.key;
      colors[node.left!.key] = 'rotating';
      if (innerKey !== undefined) colors[innerKey] = 'rotating';
      steps.push({
        title: 'Rotación LR → doble (izq luego der)',
        description: `FE(${node.key})=-2, FE(${node.left!.key})>0. Desequilibrio izq-der. Primero girar hijo izq a la izquierda, luego nodo a la derecha.`,
        state: snapshot(root(), colors, key),
        code: 'nodo.izq = rotarIzq(nodo.izq); return rotarDer(nodo)',
      });
      node.left = rotateLeft(node.left!);
      result = rotateRight(node);
    }
  } else {
    // Right subtree is 2 taller (f === 2).
    if (fe(node.right!) >= 0) {
      // RR: right child is balanced or right-heavy → single left rotation
      colors[node.right!.key] = 'rotating';
      steps.push({
        title: 'Rotación RR → giro simple a la izquierda',
        description: `FE(${node.key})=+2, FE(${node.right!.key})≥0. Desequilibrio der-der. El hijo derecho sube, el padre baja a la izquierda.`,
        state: snapshot(root(), colors, key),
        code: 'return rotarIzquierda(nodo)',
      });
      result = rotateLeft(node);
    } else {
      // RL: right child is left-heavy (fe < 0) → node.right.left is guaranteed non-null
      const innerKey = node.right!.left?.key;
      colors[node.right!.key] = 'rotating';
      if (innerKey !== undefined) colors[innerKey] = 'rotating';
      steps.push({
        title: 'Rotación RL → doble (der luego izq)',
        description: `FE(${node.key})=+2, FE(${node.right!.key})<0. Desequilibrio der-izq. Primero girar hijo der a la derecha, luego nodo a la izquierda.`,
        state: snapshot(root(), colors, key),
        code: 'nodo.der = rotarDer(nodo.der); return rotarIzq(nodo)',
      });
      node.right = rotateRight(node.right!);
      result = rotateLeft(node);
    }
  }

  // Clear rotation colors
  const clearColors = (n: AVLNode | null) => {
    if (!n) return;
    if (colors[n.key] === 'imbalanced' || colors[n.key] === 'rotating') delete colors[n.key];
    clearColors(n.left); clearColors(n.right);
  };
  clearColors(result);

  steps.push({
    title: 'Árbol reequilibrado',
    description: `Rotación aplicada. El árbol vuelve a cumplir la propiedad AVL en todos los nodos.`,
    state: snapshot(result, colors, key),
  });

  return result;
}

// ── Public API ────────────────────────────────────────────────────────────────

export interface AVLSequenceResult {
  steps: AVLStep[];
  finalRoot: AVLNode | null;
}

export function generateAVLSteps(keys: number[]): AVLSequenceResult {
  let root: AVLNode | null = null;
  const colors: Record<number, NodeColor> = {};
  const allSteps: AVLStep[] = [];

  allSteps.push({
    title: 'Árbol AVL vacío',
    description: `Vamos a insertar los valores: [${keys.join(', ')}]. Un árbol AVL mantiene |FE| ≤ 1 en cada nodo.`,
    state: snapshot(null, {}, null),
  });

  for (const key of keys) {
    root = insertStep(root, key, allSteps, colors, () => root);
  }

  // Final step: mark all nodes as done
  const markDone = (n: AVLNode | null) => {
    if (!n) return;
    colors[n.key] = 'done';
    markDone(n.left); markDone(n.right);
  };
  markDone(root);

  allSteps.push({
    title: 'Inserción completada',
    description: `Se insertaron ${keys.length} nodos. El árbol AVL está equilibrado con altura ${root ? root.height : -1}.`,
    state: snapshot(root, colors, null),
  });

  return { steps: allSteps, finalRoot: root };
}

// ── Tree layout for SVG ───────────────────────────────────────────────────────

export interface NodeLayout {
  key: number;
  x: number;
  y: number;
  height: number;
  fe: number;
}

const H_GAP = 64;   // horizontal spacing between in-order positions
const V_GAP = 72;   // vertical spacing between levels

export function computeLayout(root: AVLNode | null): NodeLayout[] {
  const layouts: NodeLayout[] = [];
  let counter = 0;

  function inorder(node: AVLNode | null, depth: number) {
    if (!node) return;
    inorder(node.left, depth + 1);
    layouts.push({ key: node.key, x: counter * H_GAP, y: depth * V_GAP, height: node.height, fe: fe(node) });
    counter++;
    inorder(node.right, depth + 1);
  }

  inorder(root, 0);

  // Center the tree
  if (layouts.length > 0) {
    const minX = Math.min(...layouts.map(l => l.x));
    const maxX = Math.max(...layouts.map(l => l.x));
    const offsetX = -(minX + maxX) / 2;
    layouts.forEach(l => l.x += offsetX);
  }

  return layouts;
}

export interface EdgeLayout {
  fromKey: number;
  toKey: number;
  x1: number; y1: number;
  x2: number; y2: number;
}

export function computeEdges(root: AVLNode | null, layoutMap: Map<number, NodeLayout>): EdgeLayout[] {
  const edges: EdgeLayout[] = [];

  function traverse(node: AVLNode | null) {
    if (!node) return;
    const parent = layoutMap.get(node.key);
    if (!parent) return;
    for (const child of [node.left, node.right]) {
      if (child) {
        const c = layoutMap.get(child.key);
        if (c) edges.push({ fromKey: node.key, toKey: child.key, x1: parent.x, y1: parent.y, x2: c.x, y2: c.y });
        traverse(child);
      }
    }
  }

  traverse(root);
  return edges;
}
