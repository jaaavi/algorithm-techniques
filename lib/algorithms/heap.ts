import type { HeapState, HeapStep, NodeColor } from '@/types/visualizer';

// Min-heap (1-indexed, heap[0] unused)

function parent(i: number) { return Math.floor(i / 2); }
function left(i: number) { return 2 * i; }
function right(i: number) { return 2 * i + 1; }

function snap(heap: number[], size: number, colors: Record<number, NodeColor>, comparing: [number,number]|null, swapping: [number,number]|null): HeapState {
  return { heap: [...heap], size, colors: { ...colors }, comparing, swapping };
}

export function generateHeapSteps(values: number[]): HeapStep[] {
  const steps: HeapStep[] = [];
  const heap: number[] = [0]; // 1-indexed
  let size = 0;
  const colors: Record<number, NodeColor> = {};

  steps.push({
    title: 'Min-Heap vacío',
    description: `Vamos a insertar: [${values.join(', ')}]. Propiedad: cada nodo ≤ sus hijos. La raíz siempre es el mínimo.`,
    state: snap(heap, size, colors, null, null),
  });

  for (const val of values) {
    // Insert at end
    heap.push(val);
    size++;
    colors[size] = 'new';

    steps.push({
      title: `Insertar ${val}`,
      description: `Añadimos ${val} al final del array en la posición ${size}. Ahora debemos "nadar hacia arriba" (swim).`,
      state: snap(heap, size, colors, null, null),
      code: `heap[++n] = ${val};  // insertar al final`,
    });

    // Swim up
    let k = size;
    while (k > 1) {
      const p = parent(k);
      colors[k] = 'active';
      colors[p] = 'active';
      steps.push({
        title: `Swim: comparar pos ${k} (${heap[k]}) con padre pos ${p} (${heap[p]})`,
        description: heap[k] < heap[p]
          ? `${heap[k]} < ${heap[p]} → intercambiar con el padre.`
          : `${heap[k]} ≥ ${heap[p]} → el heap está restaurado. Parar.`,
        state: snap(heap, size, colors, [k, p], null),
        code: `while (k > 1 && heap[k] < heap[k/2]) swap(heap[k], heap[k/2])`,
      });

      if (heap[k] >= heap[p]) {
        colors[k] = 'done';
        colors[p] = p === 1 ? 'done' : 'default';
        break;
      }

      colors[k] = 'rotating';
      colors[p] = 'rotating';
      steps.push({
        title: `Swap posición ${k} ↔ ${p}`,
        description: `Intercambiamos ${heap[k]} (pos ${k}) con ${heap[p]} (pos ${p}).`,
        state: snap(heap, size, colors, null, [k, p]),
        code: `swap(heap[${k}], heap[${p}])`,
      });

      [heap[k], heap[p]] = [heap[p], heap[k]];
      colors[k] = 'default';
      colors[p] = 'default';
      k = p;
    }
    if (k === 1) colors[1] = 'done';

    // Clear all colors
    Object.keys(colors).forEach(ki => { const idx = Number(ki); if (idx <= size) colors[idx] = 'default'; });
    colors[1] = 'done';

    steps.push({
      title: `${val} en su posición correcta`,
      description: `Heap válido. Raíz = ${heap[1]} (mínimo). Tamaño = ${size}.`,
      state: snap(heap, size, colors, null, null),
    });
  }

  // Show one extract-min
  if (size > 1) {
    const minVal = heap[1];
    colors[1] = 'imbalanced';
    steps.push({
      title: `extractMin() → extraer ${minVal}`,
      description: `Guardamos la raíz (${minVal}), ponemos el último elemento (${heap[size]}) en la raíz y reducimos el tamaño.`,
      state: snap(heap, size, colors, null, null),
      code: `T min = heap[1]; heap[1] = heap[n--]; sink(1);`,
    });

    heap[1] = heap[size];
    colors[1] = 'rotating';
    colors[size] = 'rotating';
    heap.pop();
    size--;

    steps.push({
      title: `${heap[1]} en la raíz — ejecutar sink`,
      description: `${heap[1]} está en la raíz pero puede no ser el mínimo. Hay que "hundirlo" (sink) comparando con sus hijos.`,
      state: snap(heap, size, colors, null, null),
      code: `sink(1) // bajar elemento hasta su posición correcta`,
    });

    // Sink
    let k = 1;
    while (left(k) <= size) {
      let smallest = k;
      const l = left(k);
      const r = right(k);

      colors[k] = 'active';
      if (l <= size) colors[l] = 'active';
      if (r <= size) colors[r] = 'active';

      if (l <= size && heap[l] < heap[smallest]) smallest = l;
      if (r <= size && heap[r] < heap[smallest]) smallest = r;

      steps.push({
        title: `Sink: comparar pos ${k} (${heap[k]}) con hijos`,
        description: smallest === k
          ? `${heap[k]} ≤ ambos hijos → el heap está restaurado.`
          : `Hijo menor es ${heap[smallest]} en pos ${smallest} < ${heap[k]} → intercambiar.`,
        state: snap(heap, size, colors, [k, smallest !== k ? smallest : k], null),
        code: `j = menorHijo(k); if heap[j] < heap[k]: swap; k = j`,
      });

      if (smallest === k) {
        colors[k] = 'done';
        break;
      }

      colors[k] = 'rotating';
      colors[smallest] = 'rotating';
      steps.push({
        title: `Swap pos ${k} ↔ ${smallest}`,
        description: `Intercambiamos ${heap[k]} (pos ${k}) con ${heap[smallest]} (pos ${smallest}).`,
        state: snap(heap, size, colors, null, [k, smallest]),
        code: `swap(heap[${k}], heap[${smallest}])`,
      });

      [heap[k], heap[smallest]] = [heap[smallest], heap[k]];
      colors[k] = 'default';
      colors[smallest] = 'default';
      k = smallest;
    }

    Object.keys(colors).forEach(ki => { const idx = Number(ki); if (idx <= size) colors[idx] = 'done'; });

    steps.push({
      title: `Heap válido — mínimo extraído fue ${minVal}`,
      description: `Nueva raíz = ${heap[1]} (nuevo mínimo). Operación extractMin completada en O(log n).`,
      state: snap(heap, size, colors, null, null),
    });
  }

  return steps;
}

// ── Layout for heap SVG (tree view) ──────────────────────────────────────────

export interface HeapNodeLayout {
  index: number;  // 1-indexed
  value: number;
  x: number;
  y: number;
}

const H_GAP = 56;
const V_GAP = 68;

export function computeHeapLayout(heap: number[], size: number): HeapNodeLayout[] {
  const result: HeapNodeLayout[] = [];
  if (size < 1) return result;

  const depth = Math.floor(Math.log2(size));

  for (let i = 1; i <= size; i++) {
    const d = Math.floor(Math.log2(i));
    const posInLevel = i - Math.pow(2, d);
    const nodesInLevel = Math.pow(2, d);
    const totalWidth = Math.pow(2, depth) * H_GAP;
    const x = (posInLevel + 0.5) * (totalWidth / nodesInLevel) - totalWidth / 2;
    const y = d * V_GAP;
    result.push({ index: i, value: heap[i], x, y });
  }

  return result;
}
