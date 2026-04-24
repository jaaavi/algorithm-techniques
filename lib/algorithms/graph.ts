import type { GraphNode, GraphEdge, GraphState, GraphStep } from '@/types/visualizer';

// ── Preset graphs ─────────────────────────────────────────────────────────────

export const UNDIRECTED_GRAPH: { nodes: GraphNode[]; edges: GraphEdge[] } = {
  nodes: [
    { id: 0, label: '0', x: 220, y: 40  },
    { id: 1, label: '1', x: 100, y: 130 },
    { id: 2, label: '2', x: 340, y: 130 },
    { id: 3, label: '3', x: 40,  y: 240 },
    { id: 4, label: '4', x: 180, y: 240 },
    { id: 5, label: '5', x: 310, y: 240 },
    { id: 6, label: '6', x: 130, y: 340 },
  ],
  edges: [
    { from: 0, to: 1 }, { from: 0, to: 2 },
    { from: 1, to: 3 }, { from: 1, to: 4 },
    { from: 2, to: 4 }, { from: 2, to: 5 },
    { from: 3, to: 6 }, { from: 4, to: 6 },
  ],
};

export const DIRECTED_GRAPH: { nodes: GraphNode[]; edges: GraphEdge[] } = {
  nodes: [
    { id: 0, label: 'A', x: 100, y: 60  },
    { id: 1, label: 'B', x: 280, y: 60  },
    { id: 2, label: 'C', x: 190, y: 170 },
    { id: 3, label: 'D', x: 60,  y: 280 },
    { id: 4, label: 'E', x: 320, y: 280 },
    { id: 5, label: 'F', x: 190, y: 340 },
  ],
  edges: [
    { from: 0, to: 1, directed: true },
    { from: 0, to: 2, directed: true },
    { from: 1, to: 4, directed: true },
    { from: 2, to: 3, directed: true },
    { from: 2, to: 4, directed: true },
    { from: 3, to: 5, directed: true },
    { from: 4, to: 5, directed: true },
  ],
};

// ── BFS ───────────────────────────────────────────────────────────────────────

function buildAdj(nodes: GraphNode[], edges: GraphEdge[]): Map<number, number[]> {
  const adj = new Map<number, number[]>();
  nodes.forEach(n => adj.set(n.id, []));
  edges.forEach(e => {
    adj.get(e.from)!.push(e.to);
    if (!e.directed) adj.get(e.to)!.push(e.from);
  });
  return adj;
}

function snap(
  nodes: GraphNode[],
  edges: GraphEdge[],
  nodeColors: Record<number, 'white'|'gray'|'black'>,
  current: number | null,
  queue: number[],
  activeEdge: [number,number]|null,
  distances?: Record<number,number>,
  parents?: Record<number,number|null>,
): GraphState {
  return { nodes, edges, nodeColors: { ...nodeColors }, current, queue: [...queue], activeEdge, distances: distances ? { ...distances } : undefined, parents: parents ? { ...parents } : undefined };
}

export function generateBFSSteps(
  graph: { nodes: GraphNode[]; edges: GraphEdge[] },
  startId: number,
): GraphStep[] {
  const { nodes, edges } = graph;
  const adj = buildAdj(nodes, edges);
  const steps: GraphStep[] = [];

  const colors: Record<number, 'white'|'gray'|'black'> = {};
  const dist:   Record<number, number> = {};
  const parent: Record<number, number|null> = {};
  nodes.forEach(n => { colors[n.id] = 'white'; dist[n.id] = Infinity; parent[n.id] = null; });

  steps.push({
    title: 'BFS — Estado inicial',
    description: `Todos los nodos: BLANCO (no visitados). Comenzamos BFS desde el nodo ${nodes.find(n=>n.id===startId)?.label ?? startId}.`,
    state: snap(nodes, edges, colors, null, [], null, dist, parent),
    code: `dist[${startId}] = 0; queue.push(${startId})`,
  });

  colors[startId] = 'gray';
  dist[startId] = 0;
  const queue = [startId];

  steps.push({
    title: `Enqueue nodo ${nodes.find(n=>n.id===startId)?.label ?? startId}`,
    description: `Marcamos el nodo ${nodes.find(n=>n.id===startId)?.label ?? startId} como GRIS (en la cola) y lo añadimos a la cola. Cola: [${queue.join(', ')}]`,
    state: snap(nodes, edges, colors, startId, queue, null, dist, parent),
    code: `nodeColor[${startId}] = GRAY`,
  });

  while (queue.length > 0) {
    const u = queue.shift()!;

    steps.push({
      title: `Dequeue nodo ${nodes.find(n=>n.id===u)?.label ?? u} (dist=${dist[u]})`,
      description: `Extraemos ${nodes.find(n=>n.id===u)?.label ?? u} de la cola y exploramos sus vecinos. Cola restante: [${queue.join(', ')}]`,
      state: snap(nodes, edges, colors, u, queue, null, dist, parent),
      code: `u = queue.dequeue()  // u = ${u}`,
    });

    for (const v of (adj.get(u) ?? [])) {
      steps.push({
        title: `Examinar arista ${nodes.find(n=>n.id===u)?.label ?? u} → ${nodes.find(n=>n.id===v)?.label ?? v}`,
        description: colors[v] === 'white'
          ? `Nodo ${nodes.find(n=>n.id===v)?.label ?? v} es BLANCO → descubierto por primera vez. dist[${v}] = ${dist[u]+1}.`
          : `Nodo ${nodes.find(n=>n.id===v)?.label ?? v} ya es ${colors[v] === 'gray' ? 'GRIS' : 'NEGRO'} → ignorar.`,
        state: snap(nodes, edges, colors, u, queue, [u, v], dist, parent),
        code: `if nodeColor[${v}] == WHITE: enqueue(${v})`,
      });

      if (colors[v] === 'white') {
        colors[v] = 'gray';
        dist[v] = dist[u] + 1;
        parent[v] = u;
        queue.push(v);

        steps.push({
          title: `Nodo ${nodes.find(n=>n.id===v)?.label ?? v} descubierto (dist=${dist[v]})`,
          description: `${nodes.find(n=>n.id===v)?.label ?? v} marcado GRIS. Encolado. Padre = ${nodes.find(n=>n.id===u)?.label ?? u}. Cola: [${queue.join(', ')}]`,
          state: snap(nodes, edges, colors, u, queue, [u, v], dist, parent),
          code: `nodeColor[${v}]=GRAY; dist[${v}]=${dist[v]}; queue.push(${v})`,
        });
      }
    }

    colors[u] = 'black';
    steps.push({
      title: `Nodo ${nodes.find(n=>n.id===u)?.label ?? u} completado`,
      description: `Todos los vecinos de ${nodes.find(n=>n.id===u)?.label ?? u} procesados → marcamos NEGRO. Cola: [${queue.join(', ')}]`,
      state: snap(nodes, edges, colors, null, queue, null, dist, parent),
      code: `nodeColor[${u}] = BLACK`,
    });
  }

  steps.push({
    title: 'BFS completado',
    description: `Todos los nodos alcanzables desde ${nodes.find(n=>n.id===startId)?.label ?? startId} han sido visitados. Las distancias mínimas (en aristas) son: ${Object.entries(dist).map(([k,v])=>`${nodes.find(n=>n.id===Number(k))?.label ?? k}=${v===Infinity?'∞':v}`).join(', ')}.`,
    state: snap(nodes, edges, colors, null, [], null, dist, parent),
    code: '// BFS terminado — dist[] contiene las distancias mínimas',
  });

  return steps;
}

// ── DFS ───────────────────────────────────────────────────────────────────────

export function generateDFSSteps(
  graph: { nodes: GraphNode[]; edges: GraphEdge[] },
  startId: number,
): GraphStep[] {
  const { nodes, edges } = graph;
  const adj = buildAdj(nodes, edges);
  const steps: GraphStep[] = [];

  const colors: Record<number, 'white'|'gray'|'black'> = {};
  nodes.forEach(n => { colors[n.id] = 'white'; });
  const stack: number[] = [];

  steps.push({
    title: 'DFS — Estado inicial',
    description: `Todos los nodos: BLANCO. DFS usa una pila (recursión implícita). Empezamos desde ${nodes.find(n=>n.id===startId)?.label ?? startId}.`,
    state: snap(nodes, edges, colors, null, [], null),
    code: `dfs(${startId})`,
  });

  function dfs(u: number) {
    colors[u] = 'gray';
    stack.push(u);
    steps.push({
      title: `Entrar en nodo ${nodes.find(n=>n.id===u)?.label ?? u}`,
      description: `Marcamos ${nodes.find(n=>n.id===u)?.label ?? u} como GRIS (en recursión). Pila: [${stack.join(' → ')}]`,
      state: snap(nodes, edges, colors, u, [...stack], null),
      code: `nodeColor[${u}] = GRAY  // abrir`,
    });

    for (const v of (adj.get(u) ?? [])) {
      steps.push({
        title: `Explorar arista ${nodes.find(n=>n.id===u)?.label ?? u} → ${nodes.find(n=>n.id===v)?.label ?? v}`,
        description: colors[v] === 'white'
          ? `Nodo ${nodes.find(n=>n.id===v)?.label ?? v} es BLANCO → tree-edge, continuar DFS.`
          : colors[v] === 'gray'
            ? `Nodo ${nodes.find(n=>n.id===v)?.label ?? v} es GRIS → ¡back-edge! Indica un CICLO.`
            : `Nodo ${nodes.find(n=>n.id===v)?.label ?? v} es NEGRO → cross/forward-edge, ignorar.`,
        state: snap(nodes, edges, colors, u, [...stack], [u, v]),
        code: `if nodeColor[${v}] == WHITE: dfs(${v})`,
      });

      if (colors[v] === 'white') dfs(v);
    }

    colors[u] = 'black';
    stack.pop();
    steps.push({
      title: `Salir de nodo ${nodes.find(n=>n.id===u)?.label ?? u}`,
      description: `Todos los vecinos de ${nodes.find(n=>n.id===u)?.label ?? u} procesados → marcamos NEGRO. Pila: [${stack.join(' → ')}]`,
      state: snap(nodes, edges, colors, null, [...stack], null),
      code: `nodeColor[${u}] = BLACK  // cerrar`,
    });
  }

  dfs(startId);

  // Continue with unvisited nodes
  for (const node of nodes) {
    if (colors[node.id] === 'white') {
      steps.push({
        title: `Nodo ${node.label} no alcanzado`,
        description: `El nodo ${node.label} es de una componente distinta. Lanzamos DFS desde él.`,
        state: snap(nodes, edges, colors, null, [], null),
        code: `if nodeColor[${node.id}] == WHITE: dfs(${node.id})`,
      });
      dfs(node.id);
    }
  }

  steps.push({
    title: 'DFS completado',
    description: `Todos los nodos están NEGROS. El grafo tiene ${new Set(nodes.map(n => n.id)).size} nodos totalmente explorados.`,
    state: snap(nodes, edges, colors, null, [], null),
    code: '// DFS terminado',
  });

  return steps;
}
