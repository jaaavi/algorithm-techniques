import type { LeccionSeccion } from '@/types';

interface LeccionMeta {
  id: number;
  emoji: string;
  color: string;
  bg: string;
  titulo: string;
  sub: string;
  secciones: LeccionSeccion[];
}

export const LECCIONES: LeccionMeta[] = [
  // ─── Semana 1: AVL ───
  {
    id: 1, emoji: '🌳', color: '#6366f1', bg: 'linear-gradient(135deg,#6366f1,#818cf8)',
    titulo: 'Árboles AVL',
    sub: 'Árboles binarios de búsqueda equilibrados',
    secciones: [
      {
        id: 'mot', titulo: '¿Por qué AVL? El problema del BST', html: `
<p>Un árbol BST normal tiene O(log n) <em>en el mejor caso</em>, pero si los datos llegan ordenados, se convierte en una lista enlazada con O(n).</p>
<div class="side2">
  <div class="vbox bad"><div class="vt">❌ BST con 1→2→3→4→5</div><pre class="tree">1
 \\
  2
   \\
    3
     \\
      4
       \\
        5</pre><div class="vn">Altura = n → búsqueda O(n)</div></div>
  <div class="vbox good"><div class="vt">✓ AVL con los mismos datos</div><pre class="tree">    3
   / \\
  2   4
 /     \\
1       5</pre><div class="vn">Altura ≈ log n → búsqueda O(log n) ✓</div></div>
</div>
<p>El AVL se reequilibra automáticamente en cada inserción/eliminación. Coste: unas pocas rotaciones por operación. Resultado: garantía de O(log n) siempre.</p>
`,
      },
      {
        id: 'fe', titulo: 'Factor de Equilibrio y propiedad AVL', html: `
<div class="concept"><strong>Definición:</strong> FE(nodo) = altura(subárbol derecho) − altura(subárbol izquierdo)<br><br>
La <strong>propiedad AVL</strong>: en <u>cada nodo</u>, FE ∈ {−1, 0, +1}.<br>
Si algún nodo tiene FE = ±2, el árbol está <em>desequilibrado</em> y necesita rotación.</div>
<p>La altura de un nodo nulo se define como −1, la de una hoja es 0.</p>
<div class="vbox"><div class="vt">Ejemplo: árbol AVL con FE marcados</div>
<pre class="tree">         10 [FE= 0]
        /  \\
  [FE=-1]5  15[FE=+1]
       /     \\
 [FE=0]3     20[FE=0]</pre>
<p style="font-size:12px;margin-top:6px">Todos los FE ∈ {-1,0,+1} → árbol válido ✓</p></div>
<div class="tip"><strong>🧠 Regla de altura:</strong> <code>h(nodo) = 1 + max(h(hijo_izq), h(hijo_der))</code>. Guarda la altura en cada nodo y actualízala al insertar/eliminar.</div>
`,
      },
      {
        id: 'rot', titulo: 'Las 4 rotaciones', html: `
<p>Cuando un nodo queda con FE = ±2 tras una inserción, aplicamos una de estas rotaciones:</p>
<div class="rot-grid">
  <div class="rot-card"><div class="rn">Caso LL → Rotación simple ↻ derecha</div><div class="rw">Cuándo: FE(nodo)=+2 y FE(hijo_izq)≥0</div><pre class="tree" style="font-size:11px">  A(+2)         B(0)
  /      →→→   / \\
B(+1)         C   A
/
C</pre><div class="rd">B sube, A baja a la derecha como hijo de B.</div></div>
  <div class="rot-card"><div class="rn">Caso RR → Rotación simple ↺ izquierda</div><div class="rw">Cuándo: FE(nodo)=-2 y FE(hijo_der)≤0</div><pre class="tree" style="font-size:11px">A(-2)           B(0)
  \\      →→→   / \\
  B(-1)        A   C
    \\
     C</pre><div class="rd">B sube, A baja a la izquierda como hijo de B.</div></div>
  <div class="rot-card"><div class="rn">Caso LR → Doble: primero ↺ luego ↻</div><div class="rw">Cuándo: FE(nodo)=+2 y FE(hijo_izq)=-1</div><pre class="tree" style="font-size:11px">  A(+2)         C(0)
  /      →→→   / \\
B(-1)          B   A
  \\
   C</pre><div class="rd">1º Rotar hijo_izq a izquierda (RR). 2º Rotar nodo a derecha (LL).</div></div>
  <div class="rot-card"><div class="rn">Caso RL → Doble: primero ↻ luego ↺</div><div class="rw">Cuándo: FE(nodo)=-2 y FE(hijo_der)=+1</div><pre class="tree" style="font-size:11px">A(-2)           C(0)
  \\      →→→   / \\
  B(+1)        A   B
  /
 C</pre><div class="rd">1º Rotar hijo_der a derecha (LL). 2º Rotar nodo a izquierda (RR).</div></div>
</div>
<div class="tip"><strong>🧠 Truco para recordar:</strong> LL/RR = simples (1 rotación). LR/RL = dobles (2 rotaciones). La primera letra indica dónde está el subárbol más alto, la segunda indica hacia dónde "se tuerce".</div>
`,
      },
      {
        id: 'ins', titulo: 'Algoritmo de inserción completo', html: `
<div class="algo"><div class="algo-title">Inserción en AVL — pasos</div>
<div class="as"><span class="sn">1</span>Insertar el nodo como en un BST normal (comparar con la clave, bajar por izquierda o derecha).</div>
<div class="as"><span class="sn">2</span>Al <strong>volver de la recursión</strong> (post-order), actualizar la altura del nodo actual: <code>h = 1 + max(h_izq, h_der)</code></div>
<div class="as"><span class="sn">3</span>Calcular el FE del nodo actual.</div>
<div class="as"><span class="sn">4</span>Si |FE| ≤ 1 → seguir subiendo sin hacer nada.</div>
<div class="as"><span class="sn">5</span>Si FE = +2 → mirar FE del hijo izquierdo: ≥0 → LL; =-1 → LR.</div>
<div class="as"><span class="sn">6</span>Si FE = -2 → mirar FE del hijo derecho: ≤0 → RR; =+1 → RL.</div>
<div class="as"><span class="sn">7</span>Con <strong>una sola rotación</strong> se restaura el equilibrio. Solo puede desquilibrarse el primer ancestro desequilibrado.</div>
</div>
`,
      },
      {
        id: 'cod', titulo: 'Código esencial en C++', html: `
<pre class="code"><span class="kw">struct</span> <span class="ty">Node</span> {
    <span class="kw">int</span> key, h;
    <span class="ty">Node</span> *izq, *der;
    <span class="ty">Node</span>(<span class="kw">int</span> k) : key(k), h(0), izq(<span class="nm">nullptr</span>), der(<span class="nm">nullptr</span>) {}
};

<span class="kw">int</span> <span class="fn">altura</span>(<span class="ty">Node</span>* n) { <span class="kw">return</span> n ? n-&gt;h : -1; }
<span class="kw">int</span> <span class="fn">fe</span>(<span class="ty">Node</span>* n)     { <span class="kw">return</span> <span class="fn">altura</span>(n-&gt;der) - <span class="fn">altura</span>(n-&gt;izq); }
<span class="kw">void</span> <span class="fn">updH</span>(<span class="ty">Node</span>* n)  { n-&gt;h = 1 + max(<span class="fn">altura</span>(n-&gt;izq), <span class="fn">altura</span>(n-&gt;der)); }

<span class="ty">Node</span>* <span class="fn">rotDer</span>(<span class="ty">Node</span>* a) {
    <span class="ty">Node</span>* b = a-&gt;izq;
    a-&gt;izq = b-&gt;der;  b-&gt;der = a;
    <span class="fn">updH</span>(a); <span class="fn">updH</span>(b);
    <span class="kw">return</span> b;
}
<span class="ty">Node</span>* <span class="fn">balance</span>(<span class="ty">Node</span>* n) {
    <span class="fn">updH</span>(n);
    <span class="kw">int</span> f = <span class="fn">fe</span>(n);
    <span class="kw">if</span> (f == 2) {
        <span class="kw">if</span> (<span class="fn">fe</span>(n-&gt;izq) &lt; 0) n-&gt;izq = <span class="fn">rotIzq</span>(n-&gt;izq);
        <span class="kw">return</span> <span class="fn">rotDer</span>(n);
    }
    <span class="kw">if</span> (f == -2) {
        <span class="kw">if</span> (<span class="fn">fe</span>(n-&gt;der) &gt; 0) n-&gt;der = <span class="fn">rotDer</span>(n-&gt;der);
        <span class="kw">return</span> <span class="fn">rotIzq</span>(n);
    }
    <span class="kw">return</span> n;
}</pre>
`,
      },
      {
        id: 'tip', titulo: 'Cómo atacar los problemas de AVL', html: `
<div class="tips-list">
<div class="tip-item"><span class="tic">🔍</span><div><strong>"¿Es un árbol AVL?"</strong><br>Recorre en post-order, calcula la altura de cada nodo. Si algún nodo tiene |FE|&gt;1, no es AVL. La función devuelve -1 si el subárbol no es AVL, o la altura si lo es.</div></div>
<div class="tip-item"><span class="tic">🔢</span><div><strong>"K-ésimo elemento"</strong><br>Si el AVL guarda el tamaño del subárbol izquierdo en cada nodo: si k == tam_izq+1 → este nodo; k ≤ tam_izq → buscar en izquierda con k; k &gt; tam_izq+1 → buscar en derecha con k-tam_izq-1. Coste O(log n).</div></div>
<div class="tip-item"><span class="tic">💡</span><div><strong>Usa la implementación del curso</strong><br>El AVL de Alberto Verdejo ya está implementado. Úsalo directamente. Recuerda: insert/find/erase en O(log n).</div></div>
<div class="tip-item"><span class="tic">⚠️</span><div><strong>Error frecuente</strong><br>Confundir la dirección de las rotaciones LL/RR. Recuerda: LL significa desequilibrio por la izquierda-izquierda → corriges rotando a la DERECHA. RR = rotación a la IZQUIERDA.</div></div>
</div>
`,
      },
    ],
  },

  // ─── Semana 2: Heaps ───
  {
    id: 2, emoji: '⛰️', color: '#8b5cf6', bg: 'linear-gradient(135deg,#8b5cf6,#a78bfa)',
    titulo: 'Colas de Prioridad y Montículos',
    sub: 'Binary Heaps y Priority Queues',
    secciones: [
      {
        id: 'pq', titulo: '¿Qué es una Cola de Prioridad?', html: `
<p>Una cola de prioridad permite siempre acceder al elemento <strong>mínimo</strong> (o máximo) en O(1), e insertar/eliminar en O(log n).</p>
<div class="side2">
  <div class="vbox bad"><div class="vt">❌ Array desordenado</div><p style="font-size:12px">Insertar: O(1)<br>Obtener mínimo: O(n)<br>Eliminar mínimo: O(n)</p></div>
  <div class="vbox good"><div class="vt">✓ Montículo binario</div><p style="font-size:12px">Insertar: O(log n)<br>Obtener mínimo: O(1) — siempre en raíz<br>Eliminar mínimo: O(log n)</p></div>
</div>
<p><strong>Aplicaciones:</strong> algoritmos de Dijkstra y Prim, Heapsort, simulación de eventos, scheduling.</p>
`,
      },
      {
        id: 'heap', titulo: 'Estructura del montículo binario', html: `
<div class="concept"><strong>Propiedad del heap (min-heap):</strong> cada nodo es <u>menor o igual</u> que todos sus descendientes. La raíz siempre contiene el mínimo.</div>
<p>El árbol es <strong>completo</strong>: todos los niveles llenos excepto el último, que se rellena de izquierda a derecha.</p>
<div class="vbox"><div class="vt">Ejemplo de min-heap</div>
<pre class="tree">        1
       / \\
      3    5
     / \\ / \\
    9  7 8   6</pre>
<p style="font-size:12px;margin-top:7px">1 ≤ 3,5 ✓ | 3 ≤ 9,7 ✓ | 5 ≤ 8,6 ✓</p></div>
<div class="tip"><strong>Max-heap:</strong> cada nodo es mayor o igual que sus hijos. En C++ <code>priority_queue&lt;int&gt;</code> es un max-heap por defecto.</div>
`,
      },
      {
        id: 'arr', titulo: 'Representación en array', html: `
<p>El heap se almacena en un array sin necesidad de punteros. Para el nodo en posición <code>i</code> (indexado desde 1):</p>
<div class="concept"><strong>padre(i) = i/2</strong> &nbsp;|&nbsp; <strong>hijo_izq(i) = 2·i</strong> &nbsp;|&nbsp; <strong>hijo_der(i) = 2·i + 1</strong></div>
<div class="arr-viz" style="flex-direction:column;gap:4px">
  <div style="display:flex;gap:2px;align-items:center">
    <span style="font-size:11px;width:60px;color:var(--muted)">índice:</span>
    <div class="arr-cell idx">–</div><div class="arr-cell idx">1</div><div class="arr-cell idx">2</div><div class="arr-cell idx">3</div><div class="arr-cell idx">4</div><div class="arr-cell idx">5</div><div class="arr-cell idx">6</div><div class="arr-cell idx">7</div>
  </div>
  <div style="display:flex;gap:2px;align-items:center">
    <span style="font-size:11px;width:60px;color:var(--muted)">valor:</span>
    <div class="arr-cell">–</div><div class="arr-cell hi">1</div><div class="arr-cell lo">3</div><div class="arr-cell lo">5</div><div class="arr-cell med">9</div><div class="arr-cell med">7</div><div class="arr-cell med">8</div><div class="arr-cell med">6</div>
  </div>
</div>
`,
      },
      {
        id: 'ops', titulo: 'Swim (subir) y Sink (hundir)', html: `
<div class="algo"><div class="algo-title">SWIM — restaurar tras insertar</div>
<div class="as"><span class="sn">1</span>Insertar el nuevo elemento al <strong>final del array</strong>.</div>
<div class="as"><span class="sn">2</span>Comparar con su padre: si es <strong>menor que el padre</strong> (min-heap), intercambiar.</div>
<div class="as"><span class="sn">3</span>Repetir subiendo hasta que sea mayor que el padre o llegue a la raíz. Coste: O(log n).</div>
</div>
<div class="algo"><div class="algo-title">SINK — restaurar tras extraer mínimo</div>
<div class="as"><span class="sn">1</span>Guardar la raíz (el mínimo). Poner el <strong>último elemento en la raíz</strong>. Reducir tamaño en 1.</div>
<div class="as"><span class="sn">2</span>Comparar con sus hijos. Si es mayor que alguno, intercambiar con el <strong>hijo más pequeño</strong>.</div>
<div class="as"><span class="sn">3</span>Repetir bajando hasta que sea menor que ambos hijos o sea hoja. Coste: O(log n).</div>
</div>
`,
      },
      {
        id: 'cod2', titulo: 'Código esencial', html: `
<pre class="code"><span class="kw">template</span>&lt;<span class="kw">typename</span> <span class="ty">T</span>&gt;
<span class="kw">class</span> <span class="ty">MinHeap</span> {
    vector&lt;<span class="ty">T</span>&gt; h;
    <span class="kw">int</span> n = 0;
    <span class="kw">void</span> <span class="fn">swim</span>(<span class="kw">int</span> k) {
        <span class="kw">while</span> (k &gt; 1 &amp;&amp; h[k] &lt; h[k/2]) { swap(h[k], h[k/2]); k /= 2; }
    }
    <span class="kw">void</span> <span class="fn">sink</span>(<span class="kw">int</span> k) {
        <span class="kw">while</span> (2*k &lt;= n) {
            <span class="kw">int</span> j = 2*k;
            <span class="kw">if</span> (j &lt; n &amp;&amp; h[j+1] &lt; h[j]) j++;
            <span class="kw">if</span> (h[k] &lt;= h[j]) <span class="kw">break</span>;
            swap(h[k], h[j]); k = j;
        }
    }
<span class="kw">public</span>:
    <span class="kw">void</span> <span class="fn">insert</span>(<span class="ty">T</span> val) { h.push_back(val); <span class="fn">swim</span>(++n); }
    <span class="ty">T</span> <span class="fn">min</span>() { <span class="kw">return</span> h[1]; }
    <span class="ty">T</span> <span class="fn">delMin</span>() {
        <span class="ty">T</span> m = h[1]; swap(h[1], h[n--]); h.pop_back(); <span class="fn">sink</span>(1); <span class="kw">return</span> m;
    }
};</pre>
`,
      },
      {
        id: 'tip2', titulo: 'Cuándo usar min-heap vs max-heap', html: `
<div class="tips-list">
<div class="tip-item"><span class="tic">🔵</span><div><strong>Min-heap</strong>: cuando necesitas procesar siempre el elemento de MENOR prioridad (Dijkstra, SPT, urgencias médicas, etc.)</div></div>
<div class="tip-item"><span class="tic">🔴</span><div><strong>Max-heap</strong>: cuando necesitas el MAYOR (encontrar los k mayores elementos, scheduler con mayor beneficio, etc.)</div></div>
<div class="tip-item"><span class="tic">🔀</span><div><strong>Dos heaps</strong>: para la mediana dinámica (un max-heap con la mitad inferior, un min-heap con la mitad superior).</div></div>
<div class="tip-item"><span class="tic">📦</span><div><strong>En C++:</strong> <code>priority_queue&lt;int&gt;</code> = max-heap. Para min-heap: <code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code>.</div></div>
</div>
`,
      },
    ],
  },

  // ─── Semana 3: Heapsort / IndexPQ ───
  {
    id: 3, emoji: '🔢', color: '#a855f7', bg: 'linear-gradient(135deg,#a855f7,#c084fc)',
    titulo: 'Heapsort e IndexPQ',
    sub: 'Ordenación y cola de prioridad indexada',
    secciones: [
      {
        id: 'hs1', titulo: 'Heapsort: idea y algoritmo', html: `
<p>Heapsort aprovecha la estructura del heap para ordenar in-place en O(n log n) en el <strong>peor caso</strong>, sin espacio extra.</p>
<div class="algo"><div class="algo-title">Algoritmo Heapsort</div>
<div class="as"><span class="sn">1</span><strong>Construir un max-heap</strong> desde el array: aplicar sink a todos los nodos internos de derecha a izquierda. Coste: O(n).</div>
<div class="as"><span class="sn">2</span><strong>Repetir n veces:</strong> intercambiar la raíz (máximo) con el último elemento activo, reducir el tamaño del heap en 1, hacer sink a la nueva raíz.</div>
<div class="as"><span class="sn">3</span>El resultado es el array ordenado de menor a mayor.</div>
</div>
<div class="steps-trace"><div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:6px">TRAZA con [5,3,8,1,2]</div>
<div class="trace-step"><span class="tsn">Build heap</span><span>max-heap: [–,8,3,5,1,2]</span></div>
<div class="trace-step"><span class="tsn">Paso 1</span><span>swap(8,2) → [–,2,3,5,1,<b>8</b>]. Sink(2): →[–,5,3,2,1,8]. Ordenado: {8}</span></div>
<div class="trace-step"><span class="tsn">Paso 2</span><span>swap(5,1) → [–,1,3,2,<b>5</b>,8]. Sink: →[–,3,1,2,5,8]. Ordenado: {5,8}</span></div>
<div class="trace-step"><span class="tsn">...</span><span>Continúa hasta ordenar todo: [1,2,3,5,8] ✓</span></div>
</div>
<div class="concept"><strong>Complejidades:</strong> O(n) build + O(n log n) ordenar = <strong>O(n log n) total</strong>. In-place O(1) extra. No estable.</div>
`,
      },
      {
        id: 'ipq', titulo: 'IndexPQ — Cola de Prioridad Indexada', html: `
<p>Una PQ normal no permite <strong>actualizar la prioridad</strong> de un elemento ya insertado. La IndexPQ sí, en O(log n).</p>
<div class="concept"><strong>¿Cuándo necesitas IndexPQ?</strong><br>Cuando tienes elementos con un <em>índice fijo</em> (p.ej. nodos de un grafo) y necesitas cambiar su prioridad dinámicamente. Esencial en Dijkstra y Prim.</div>
<div class="algo"><div class="algo-title">Operaciones clave</div>
<div class="as"><span class="sn">insert(i,k)</span>Añadir índice i con clave k. Como swim normal.</div>
<div class="as"><span class="sn">decreaseKey(i,k)</span>Reducir la clave del índice i a k. Actualizar keys[i], luego swim desde qp[i].</div>
<div class="as"><span class="sn">increaseKey(i,k)</span>Aumentar la clave del índice i a k. Actualizar keys[i], luego sink desde qp[i].</div>
<div class="as"><span class="sn">contains(i)</span>¿Está el índice i en la cola? Comprobar qp[i] != -1. O(1).</div>
</div>
<div class="tip"><strong>Aplicación en Dijkstra:</strong> cuando encontramos un camino más corto hacia el nodo v, llamamos <code>decreaseKey(v, nuevaDist)</code> en O(log n) en lugar de reinsertar el nodo.</div>
`,
      },
      {
        id: 'tip3', titulo: 'Patrones en los problemas', html: `
<div class="tips-list">
<div class="tip-item"><span class="tic">📊</span><div><strong>Reconocer Heapsort</strong>: si piden ordenar in-place con O(n log n) garantizado en el peor caso.</div></div>
<div class="tip-item"><span class="tic">🔄</span><div><strong>Reconocer IndexPQ</strong>: si tienes un grafo y necesitas Dijkstra o Prim con actualizaciones de prioridad eficientes.</div></div>
<div class="tip-item"><span class="tic">🏆</span><div><strong>Problema "12 points go to…"</strong>: mantener un ranking actualizable → IndexPQ o PQ con reinserciones. ¿Necesito actualizar prioridades ya insertadas? Si sí → IndexPQ.</div></div>
</div>
`,
      },
    ],
  },

  // ─── Semana 4: Grafos No Dirigidos ───
  {
    id: 4, emoji: '🕸️', color: '#ec4899', bg: 'linear-gradient(135deg,#ec4899,#f472b6)',
    titulo: 'Grafos No Dirigidos',
    sub: 'DFS, BFS y componentes conexas',
    secciones: [
      {
        id: 'rep', titulo: 'Representación de grafos', html: `
<p>Un grafo G = (V, E) tiene vértices V y aristas E. Para representarlo en código:</p>
<div class="side2">
  <div class="vbox"><div class="vt">Lista de adyacencia (recomendada)</div>
  <pre style="font-size:12px;font-family:monospace">vector&lt;int&gt; adj[V];
adj[u].push_back(v);
adj[v].push_back(u);</pre>
  <p style="font-size:11.5px;margin-top:6px">Espacio: O(V+E). Ideal para grafos dispersos.</p></div>
  <div class="vbox"><div class="vt">Matriz de adyacencia</div>
  <pre style="font-size:12px;font-family:monospace">bool adj[V][V] = {};
adj[u][v] = adj[v][u] = true;</pre>
  <p style="font-size:11.5px;margin-top:6px">Espacio: O(V²). Ideal para grafos densos.</p></div>
</div>
<div class="tip"><strong>En este curso:</strong> siempre usar lista de adyacencia. Los grafos de los problemas son dispersos (E ≪ V²).</div>
`,
      },
      {
        id: 'dfs', titulo: 'DFS — Recorrido en Profundidad', html: `
<div class="concept"><strong>Idea:</strong> explorar tan lejos como sea posible antes de retroceder. Usa una pila (implícita en la recursión).</div>
<pre class="code"><span class="kw">void</span> <span class="fn">dfs</span>(<span class="kw">int</span> u, vector&lt;<span class="kw">int</span>&gt; adj[], <span class="kw">bool</span> vis[]) {
    vis[u] = <span class="kw">true</span>;
    <span class="kw">for</span> (<span class="kw">int</span> v : adj[u])
        <span class="kw">if</span> (!vis[v]) <span class="fn">dfs</span>(v, adj, vis);
}</pre>
<div class="steps-trace"><div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:6px">TRAZA DFS desde nodo 0 en grafo {0-1, 0-2, 1-3, 2-3}</div>
<div class="trace-step"><span class="tsn">vis[0]=T</span><span>Vecinos de 0: {1,2}. Visitar 1.</span></div>
<div class="trace-step"><span class="tsn">vis[1]=T</span><span>Vecinos de 1: {0,3}. 0 ya visitado. Visitar 3.</span></div>
<div class="trace-step"><span class="tsn">vis[3]=T</span><span>Vecinos de 3: {1,2}. 1 ya visitado. Visitar 2.</span></div>
<div class="trace-step"><span class="tsn">Orden</span><span>DFS visit: 0→1→3→2</span></div>
</div>
`,
      },
      {
        id: 'bfs', titulo: 'BFS — Recorrido en Anchura', html: `
<div class="concept"><strong>Idea:</strong> explorar nivel a nivel. Usa una cola (FIFO). Garantiza camino más corto en grafos no ponderados.</div>
<pre class="code"><span class="kw">void</span> <span class="fn">bfs</span>(<span class="kw">int</span> s, vector&lt;<span class="kw">int</span>&gt; adj[], <span class="kw">int</span> dist[]) {
    queue&lt;<span class="kw">int</span>&gt; q;
    dist[s] = 0; q.push(s);
    <span class="kw">while</span> (!q.empty()) {
        <span class="kw">int</span> u = q.front(); q.pop();
        <span class="kw">for</span> (<span class="kw">int</span> v : adj[u])
            <span class="kw">if</span> (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
    }
}</pre>
<div class="tip"><strong>DFS vs BFS:</strong><br>DFS: pila → profundidad → útil para detectar ciclos, componentes.<br>BFS: cola → niveles → útil para camino mínimo, bipartito.</div>
`,
      },
      {
        id: 'cc', titulo: 'Componentes conexas y bipartito', html: `
<div class="algo"><div class="algo-title">Encontrar todas las componentes conexas</div>
<div class="as"><span class="sn">1</span>Iterar por todos los vértices v de 0 a V-1.</div>
<div class="as"><span class="sn">2</span>Si v no está visitado, hacer DFS/BFS desde v. Cada llamada descubre una componente.</div>
<div class="as"><span class="sn">3</span>Contar cuántas veces se llama a DFS/BFS = número de componentes.</div>
</div>
<pre class="code"><span class="kw">int</span> componentes = 0;
<span class="kw">for</span> (<span class="kw">int</span> v = 0; v &lt; V; v++)
    <span class="kw">if</span> (!vis[v]) { <span class="fn">dfs</span>(v, adj, vis); componentes++; }</pre>
<div class="tips-list">
<div class="tip-item"><span class="tic">🕸️</span><div><strong>Flood fill</strong>: DFS en una rejilla 2D. Desde cada celda no visitada, explorar las 4 celdas adyacentes del mismo tipo. Coste total O(filas × columnas).</div></div>
<div class="tip-item"><span class="tic">📏</span><div><strong>Distancia mínima</strong>: BFS desde el origen. <code>dist[v]</code> da el número mínimo de aristas.</div></div>
</div>
`,
      },
    ],
  },

  // ─── Semana 5: Grafos Dirigidos ───
  {
    id: 5, emoji: '➡️', color: '#f43f5e', bg: 'linear-gradient(135deg,#f43f5e,#fb7185)',
    titulo: 'Grafos Dirigidos',
    sub: 'Dígrafos, orden topológico y ciclos',
    secciones: [
      {
        id: 'dag', titulo: 'DAG y orden topológico', html: `
<div class="concept"><strong>DAG</strong> (Directed Acyclic Graph): dígrafo sin ciclos. Condición necesaria y suficiente para que exista un orden topológico.</div>
<div class="algo"><div class="algo-title">Algoritmo de Kahn (BFS topológico)</div>
<div class="as"><span class="sn">1</span>Calcular el <strong>in-degree</strong> (grado de entrada) de cada nodo.</div>
<div class="as"><span class="sn">2</span>Añadir a la cola todos los nodos con in-degree = 0.</div>
<div class="as"><span class="sn">3</span>Extraer un nodo u, añadirlo al orden. Para cada vecino v: decrementar in-degree[v]. Si = 0, añadir a la cola.</div>
<div class="as"><span class="sn">4</span>Si se procesaron todos los nodos → DAG válido. Si quedan nodos sin procesar → <strong>hay un ciclo</strong>.</div>
</div>
`,
      },
      {
        id: 'ciclos', titulo: 'Detección de ciclos con DFS de 3 colores', html: `
<div class="concept"><strong>Los 3 colores:</strong><br>
🔵 <strong>BLANCO</strong>: nodo no visitado.<br>
🟡 <strong>GRIS</strong>: nodo en la pila de recursión actual (abierto).<br>
⚫ <strong>NEGRO</strong>: nodo completamente procesado (cerrado).</div>
<pre class="code"><span class="kw">bool</span> <span class="fn">hayCiclo</span>(<span class="kw">int</span> u) {
    color[u] = GRIS;
    <span class="kw">for</span> (<span class="kw">int</span> v : adj[u]) {
        <span class="kw">if</span> (color[v] == GRIS) <span class="kw">return true</span>;
        <span class="kw">if</span> (color[v] == BLANCO &amp;&amp; <span class="fn">hayCiclo</span>(v)) <span class="kw">return true</span>;
    }
    color[u] = NEGRO;
    <span class="kw">return false</span>;
}</pre>
<div class="tip"><strong>Orden topológico con DFS:</strong> al colorear un nodo de NEGRO, añadirlo al <em>frente</em> de una lista. La lista final es un orden topológico válido.</div>
`,
      },
      {
        id: 'tip5', titulo: 'Patrones en los problemas', html: `
<div class="tips-list">
<div class="tip-item"><span class="tic">📋</span><div><strong>"Ordenar tareas" / "Sistema de inecuaciones"</strong>: siempre es Kahn o DFS topológico. Si hay ciclo → imposible.</div></div>
<div class="tip-item"><span class="tic">🎮</span><div><strong>"Serpientes y Escaleras"</strong>: BFS en el dígrafo de estados. Cada estado es una casilla. La distancia BFS es el mínimo de turnos.</div></div>
<div class="tip-item"><span class="tic">⚙️</span><div><strong>"Máquina calculadora"</strong>: propagación de valores en un DAG. Calcular en orden topológico.</div></div>
<div class="tip-item"><span class="tic">⚠️</span><div><strong>Error frecuente</strong>: olvidar que en un dígrafo, una arista u→v solo permite ir de u a v.</div></div>
</div>
`,
      },
    ],
  },

  // ─── Semana 6: Union-Find + ARM ───
  {
    id: 6, emoji: '🌲', color: '#f97316', bg: 'linear-gradient(135deg,#f97316,#fb923c)',
    titulo: 'Conjuntos Disjuntos y ARM',
    sub: 'Union-Find, Kruskal y Prim',
    secciones: [
      {
        id: 'uf', titulo: 'Union-Find: estructura de conjuntos disjuntos', html: `
<div class="algo"><div class="algo-title">Operaciones</div>
<div class="as"><span class="sn">find(x)</span>Devuelve la raíz del árbol que contiene x. Con <strong>compresión de caminos</strong>: conecta todos los nodos del camino directamente a la raíz.</div>
<div class="as"><span class="sn">union(x,y)</span>Une los conjuntos de x e y. Con <strong>unión por rango</strong>: el árbol más bajo se cuelga del más alto.</div>
</div>
<pre class="code"><span class="kw">struct</span> <span class="ty">UF</span> {
    vector&lt;<span class="kw">int</span>&gt; p, rango;
    <span class="ty">UF</span>(<span class="kw">int</span> n) : p(n), rango(n, 0) { iota(p.begin(), p.end(), 0); }
    <span class="kw">int</span> <span class="fn">find</span>(<span class="kw">int</span> x) { <span class="kw">if</span> (p[x] != x) p[x] = <span class="fn">find</span>(p[x]); <span class="kw">return</span> p[x]; }
    <span class="kw">void</span> <span class="fn">unite</span>(<span class="kw">int</span> x, <span class="kw">int</span> y) {
        x = <span class="fn">find</span>(x); y = <span class="fn">find</span>(y); <span class="kw">if</span> (x==y) <span class="kw">return</span>;
        <span class="kw">if</span> (rango[x] &lt; rango[y]) swap(x,y); p[y]=x;
        <span class="kw">if</span> (rango[x]==rango[y]) rango[x]++;
    }
    <span class="kw">bool</span> <span class="fn">mismoConj</span>(<span class="kw">int</span> x, <span class="kw">int</span> y) { <span class="kw">return</span> <span class="fn">find</span>(x)==<span class="fn">find</span>(y); }
};</pre>
<div class="concept"><strong>Complejidad amortizada:</strong> casi O(1) por operación (O(α(n))). Imprescindible en Kruskal.</div>
`,
      },
      {
        id: 'kruskal', titulo: 'Algoritmo de Kruskal', html: `
<div class="algo"><div class="algo-title">Kruskal — greedy por aristas</div>
<div class="as"><span class="sn">1</span>Ordenar todas las aristas por peso ascendente.</div>
<div class="as"><span class="sn">2</span>Para cada arista (u,v,w): si find(u) ≠ find(v) → añadir al ARM y hacer union(u,v).</div>
<div class="as"><span class="sn">3</span>Parar cuando el ARM tenga V-1 aristas.</div>
</div>
<pre class="code"><span class="kw">int</span> <span class="fn">kruskal</span>(vector&lt;tuple&lt;<span class="kw">int,int,int</span>&gt;&gt; aristas, <span class="kw">int</span> V) {
    sort(aristas.begin(), aristas.end());
    <span class="ty">UF</span> uf(V); <span class="kw">int</span> pesoTotal = 0;
    <span class="kw">for</span> (<span class="kw">auto</span> [w,u,v] : aristas)
        <span class="kw">if</span> (!uf.<span class="fn">mismoConj</span>(u,v)) { uf.<span class="fn">unite</span>(u,v); pesoTotal += w; }
    <span class="kw">return</span> pesoTotal;
}</pre>
<div class="concept"><strong>Complejidad:</strong> O(E log E) por el sort.</div>
`,
      },
      {
        id: 'prim', titulo: 'Algoritmo de Prim', html: `
<div class="algo"><div class="algo-title">Prim — greedy por vértices (con PQ)</div>
<div class="as"><span class="sn">1</span>Iniciar con cualquier vértice s. dist[s]=0, dist[v]=∞ para los demás.</div>
<div class="as"><span class="sn">2</span>Usar una min-PQ. Extraer el vértice u con menor dist[u].</div>
<div class="as"><span class="sn">3</span>Para cada vecino v de u: si w(u,v) &lt; dist[v], actualizar dist[v].</div>
<div class="as"><span class="sn">4</span>Repetir hasta procesar todos los vértices.</div>
</div>
<div class="tip"><strong>Kruskal vs Prim:</strong><br>
• Kruskal: mejor para grafos dispersos. Necesita ordenar aristas.<br>
• Prim: mejor para grafos densos.<br>
• En los problemas del curso: Kruskal suele ser más sencillo.</div>
`,
      },
    ],
  },

  // ─── Semana 7: Dijkstra ───
  {
    id: 7, emoji: '🗺️', color: '#eab308', bg: 'linear-gradient(135deg,#ca8a04,#eab308)',
    titulo: 'Caminos Mínimos',
    sub: 'Dijkstra y algoritmo de caminos más cortos',
    secciones: [
      {
        id: 'relax', titulo: 'Relajación de aristas', html: `
<div class="concept"><strong>Idea central:</strong> mantenemos una estimación dist[v] de la distancia mínima desde el origen s. Inicialmente dist[s]=0, dist[v]=∞ para todo v≠s.</div>
<div class="algo"><div class="algo-title">Operación de relajación</div>
<div class="as"><span class="sn">Si</span><strong>dist[u] + w &lt; dist[v]</strong>: actualizar dist[v] = dist[u] + w y registrar prev[v] = u.</div>
</div>
`,
      },
      {
        id: 'dijkstra', titulo: 'Algoritmo de Dijkstra paso a paso', html: `
<div class="algo"><div class="algo-title">Dijkstra con min-heap</div>
<div class="as"><span class="sn">1</span>dist[s]=0. Insertar (0, s) en la PQ. dist[v]=∞ para los demás.</div>
<div class="as"><span class="sn">2</span>Extraer (d, u) de la PQ (el de menor distancia).</div>
<div class="as"><span class="sn">3</span>Si d &gt; dist[u]: descartar (entrada obsoleta).</div>
<div class="as"><span class="sn">4</span>Para cada arista (u→v, w): si dist[u]+w &lt; dist[v]: actualizar dist[v] y añadir a la PQ.</div>
<div class="as"><span class="sn">5</span>Repetir hasta que la PQ esté vacía.</div>
</div>
<div class="steps-trace"><div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:6px">TRAZA: grafo con 4 nodos, origen = 0</div>
<div class="trace-step"><span class="tsn">Inicio</span><span>dist=[0,∞,∞,∞]. PQ={(0,0)}</span></div>
<div class="trace-step"><span class="tsn">Extraer(0,0)</span><span>Relajar 0→1: dist[1]=4. Relajar 0→2: dist[2]=1. PQ={(1,2),(4,1)}</span></div>
<div class="trace-step"><span class="tsn">Extraer(1,2)</span><span>Relajar 2→1: dist[1]=min(4,3)=3. Relajar 2→3: dist[3]=6.</span></div>
<div class="trace-step"><span class="tsn">Resultado</span><span><strong>dist=[0,3,1,4]</strong></span></div>
</div>
`,
      },
      {
        id: 'cod7', titulo: 'Código de Dijkstra en C++', html: `
<pre class="code">vector&lt;<span class="kw">int</span>&gt; <span class="fn">dijkstra</span>(<span class="kw">int</span> s, <span class="kw">int</span> V, vector&lt;pair&lt;<span class="kw">int,int</span>&gt;&gt; adj[]) {
    vector&lt;<span class="kw">int</span>&gt; dist(V, <span class="ty">INT_MAX</span>);
    priority_queue&lt;pair&lt;<span class="kw">int,int</span>&gt;,vector&lt;pair&lt;<span class="kw">int,int</span>&gt;&gt;,greater&lt;&gt;&gt; pq;
    dist[s]=0; pq.push({0,s});
    <span class="kw">while</span> (!pq.empty()) {
        <span class="kw">auto</span> [d,u] = pq.top(); pq.pop();
        <span class="kw">if</span> (d &gt; dist[u]) <span class="kw">continue</span>;
        <span class="kw">for</span> (<span class="kw">auto</span> [v,w] : adj[u])
            <span class="kw">if</span> (dist[u]+w &lt; dist[v]) { dist[v]=dist[u]+w; pq.push({dist[v],v}); }
    }
    <span class="kw">return</span> dist;
}</pre>
<div class="concept"><strong>Complejidad:</strong> O((V+E) log V).</div>
<div class="warn-box"><strong>⚠️ Dijkstra NO funciona con pesos negativos.</strong> Si hay aristas negativas, usar Bellman-Ford.</div>
`,
      },
      {
        id: 'tip7', titulo: 'Variantes y patrones', html: `
<div class="tips-list">
<div class="tip-item"><span class="tic">🔄</span><div><strong>Dijkstra desde múltiples orígenes</strong>: inicializar dist[v]=0 para todos los orígenes e insertarlos todos en la PQ al inicio.</div></div>
<div class="tip-item"><span class="tic">📍</span><div><strong>Reconstruir el camino</strong>: guardar un array <code>prev[v]</code>. Al relajar, actualizar prev[v]=u. Seguir prev desde el destino al origen.</div></div>
<div class="tip-item"><span class="tic">🏷️</span><div><strong>Pesos unitarios</strong>: si todos los pesos son 1, BFS es suficiente y más eficiente.</div></div>
</div>
`,
      },
    ],
  },

  // ─── Semana 8: Greedy I ───
  {
    id: 8, emoji: '🎒', color: '#22c55e', bg: 'linear-gradient(135deg,#16a34a,#22c55e)',
    titulo: 'Algoritmos Voraces I',
    sub: 'Greedy: selección de actividades y mochila real',
    secciones: [
      {
        id: 'greedy', titulo: 'La idea greedy', html: `
<div class="concept"><strong>Un algoritmo voraz</strong> toma siempre la decisión <em>localmente óptima</em> en cada paso, sin reconsiderar decisiones anteriores. Funciona cuando el problema tiene:<br>
1. <strong>Propiedad de elección greedy:</strong> la elección local óptima conduce a la solución global óptima.<br>
2. <strong>Subestructura óptima:</strong> la solución óptima contiene soluciones óptimas a subproblemas.</div>
<div class="side2">
  <div class="vbox good"><div class="vt">✓ Problemas con solución greedy</div><p style="font-size:12px">Selección de actividades, mochila real, Kruskal, Prim, Dijkstra, SPT, deadline scheduling.</p></div>
  <div class="vbox bad"><div class="vt">❌ Greedy NO funciona siempre</div><p style="font-size:12px">Mochila 0/1, cambio de monedas con monedas arbitrarias. Necesitan DP o backtracking.</p></div>
</div>
<div class="tip"><strong>Cómo saber si el greedy funciona:</strong> demuéstralo por exchange argument: supón que existe una solución óptima diferente a la greedy y muestra que puedes transformarla sin empeorarla.</div>
`,
      },
      {
        id: 'act', titulo: 'Selección de actividades', html: `
<p>Dado un conjunto de actividades con hora de inicio y fin, encontrar el máximo número de actividades compatibles (sin solape).</p>
<div class="algo"><div class="algo-title">Greedy: ordenar por hora de fin</div>
<div class="as"><span class="sn">1</span>Ordenar las actividades por tiempo de fin ascendente.</div>
<div class="as"><span class="sn">2</span>Seleccionar siempre la primera actividad compatible (que empiece ≥ fin de la última elegida).</div>
</div>
<div class="tip"><strong>¿Por qué elegir por tiempo de fin?</strong> La actividad que acaba antes "libera" más tiempo para las siguientes. Cualquier otra elección dejaría menos o igual espacio.</div>
`,
      },
      {
        id: 'mochila', titulo: 'Mochila real (fraccional)', html: `
<p>Tenemos una mochila de capacidad W y n objetos con peso w_i y valor v_i. <strong>Podemos tomar fracciones</strong>.</p>
<div class="algo"><div class="algo-title">Greedy: ordenar por ratio valor/peso</div>
<div class="as"><span class="sn">1</span>Calcular el ratio r_i = v_i / w_i para cada objeto.</div>
<div class="as"><span class="sn">2</span>Ordenar los objetos por r_i descendente.</div>
<div class="as"><span class="sn">3</span>Tomar objetos completos mientras quepan. Si el siguiente no cabe entero, tomar la fracción que rellene la mochila.</div>
</div>
<div class="warn-box"><strong>Mochila 0/1 (objetos no fraccionables):</strong> este greedy NO da la solución óptima. Necesitas programación dinámica.</div>
`,
      },
    ],
  },

  // ─── Semana 9: Greedy II ───
  {
    id: 9, emoji: '⏱️', color: '#06b6d4', bg: 'linear-gradient(135deg,#0891b2,#06b6d4)',
    titulo: 'Algoritmos Voraces II',
    sub: 'Tiempo mínimo en sistema y tareas con plazo',
    secciones: [
      {
        id: 'spt', titulo: 'Minimizar tiempo total en sistema (SPT)', html: `
<p>Queremos minimizar la suma de los tiempos en el sistema de todos los trabajos.</p>
<div class="concept"><strong>Regla SPT</strong> (Shortest Processing Time First): ordenar los trabajos por t_i ascendente. El trabajo más corto primero.</div>
<div class="steps-trace"><div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:6px">Ejemplo: trabajos con tiempos [3, 1, 4, 1, 5]</div>
<div class="trace-step"><span class="tsn">SPT orden</span><span>1, 1, 3, 4, 5. Tiempos en sistema: 1, 2, 5, 9, 14. Suma = <strong>31</strong></span></div>
<div class="trace-step"><span class="tsn">Sin orden</span><span>3, 1, 4, 1, 5. Suma = <strong>38</strong> (peor)</span></div>
</div>
`,
      },
      {
        id: 'deadline', titulo: 'Tareas con plazo y beneficio', html: `
<p>Cada tarea i tiene: duración 1 unidad, un plazo d_i y un beneficio b_i. Maximizar el beneficio total.</p>
<div class="algo"><div class="algo-title">Greedy: ordenar por beneficio descendente</div>
<div class="as"><span class="sn">1</span>Ordenar tareas por beneficio descendente.</div>
<div class="as"><span class="sn">2</span>Para cada tarea, intentar asignarla en la última ranura libre antes de su deadline.</div>
<div class="as"><span class="sn">3</span>Si hay ranura libre → asignar y sumar el beneficio. Si no hay → descartar.</div>
</div>
<div class="tip"><strong>Para encontrar la última ranura libre:</strong> usa Union-Find. find(d) devuelve la última ranura libre ≤ d. Al usar una ranura, hacer union(ranura, ranura-1).</div>
`,
      },
    ],
  },

  // ─── Semana 10: Programación Dinámica ───
  {
    id: 10, emoji: '💡', color: '#14b8a6', bg: 'linear-gradient(135deg,#0d9488,#14b8a6)',
    titulo: 'Programación Dinámica',
    sub: 'Cambio de monedas y subestructura óptima',
    secciones: [
      {
        id: 'cuando', titulo: '¿Cuándo usar Programación Dinámica?', html: `
<div class="concept">
1. <strong>Subestructura óptima:</strong> la solución óptima se construye a partir de soluciones óptimas a subproblemas.<br>
2. <strong>Solapamiento de subproblemas:</strong> los mismos subproblemas se resuelven múltiples veces en la recursión ingenua.
</div>
<div class="algo"><div class="algo-title">Cómo plantear un problema de DP</div>
<div class="as"><span class="sn">1</span>Definir dp[i]: ¿qué representa exactamente?</div>
<div class="as"><span class="sn">2</span>Encontrar la <strong>ecuación de recurrencia</strong>.</div>
<div class="as"><span class="sn">3</span>Definir los <strong>casos base</strong>.</div>
<div class="as"><span class="sn">4</span>Determinar el <strong>orden de cálculo</strong>.</div>
</div>
`,
      },
      {
        id: 'memo', titulo: 'Memoización vs Tabulación', html: `
<div class="side2">
  <div class="vbox"><div class="vt">Top-down: Memoización</div>
  <pre style="font-size:11.5px;font-family:monospace">map&lt;int,int&gt; memo;
int dp(int n) {
  if (n &lt;= 1) return n;
  if (memo.count(n)) return memo[n];
  return memo[n] = dp(n-1)+dp(n-2);
}</pre>
  <p style="font-size:11.5px;margin-top:6px">Recursión + caché. Solo calcula lo necesario.</p></div>
  <div class="vbox"><div class="vt">Bottom-up: Tabulación</div>
  <pre style="font-size:11.5px;font-family:monospace">vector&lt;int&gt; dp(n+1);
dp[0]=0; dp[1]=1;
for (int i=2; i&lt;=n; i++)
  dp[i] = dp[i-1]+dp[i-2];</pre>
  <p style="font-size:11.5px;margin-top:6px">Tabla iterativa. Más eficiente (sin overhead de recursión).</p></div>
</div>
<div class="tip"><strong>En el curso:</strong> la tabulación (bottom-up) suele ser más eficiente. Úsala cuando tengas clara la recurrencia.</div>
`,
      },
      {
        id: 'monedas', titulo: 'Cambio de monedas — el ejemplo canónico', html: `
<div class="concept"><strong>Definición de dp:</strong> dp[i] = mínimo número de monedas para conseguir el importe i.<br>
<strong>Recurrencia:</strong> dp[i] = min(dp[i − c] + 1) para toda moneda c ≤ i.<br>
<strong>Caso base:</strong> dp[0] = 0.</div>
<div class="steps-trace"><div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:6px">TRAZA: monedas={1,3,4}, importe=6</div>
<div class="trace-step"><span class="tsn">dp[0]=0</span><span>Base.</span></div>
<div class="trace-step"><span class="tsn">dp[3]=1</span><span>min(dp[2]+1, dp[0]+1)=min(3,1)=1. Una moneda de 3.</span></div>
<div class="trace-step"><span class="tsn">dp[4]=1</span><span>min(dp[3]+1, dp[1]+1, dp[0]+1)=min(2,2,1)=1. Una moneda de 4.</span></div>
<div class="trace-step"><span class="tsn">dp[6]=2</span><span>→ 3+3 ✓</span></div>
</div>
<div class="warn-box"><strong>¿Por qué el greedy falla aquí?</strong> Con monedas {1,3,4} e importe 6: greedy=4+1+1=3 monedas. DP=3+3=2 monedas.</div>
`,
      },
      {
        id: 'cod10', titulo: 'Código y reconstrucción de solución', html: `
<pre class="code">vector&lt;<span class="kw">int</span>&gt; dp(importe+1, <span class="ty">INT_MAX</span>/2);
vector&lt;<span class="kw">int</span>&gt; which(importe+1, -1);
dp[0] = 0;
<span class="kw">for</span> (<span class="kw">int</span> i=1; i&lt;=importe; i++)
    <span class="kw">for</span> (<span class="kw">int</span> c : monedas)
        <span class="kw">if</span> (c&lt;=i &amp;&amp; dp[i-c]+1 &lt; dp[i])
            { dp[i]=dp[i-c]+1; which[i]=c; }

<span class="cm">// Reconstruir:</span>
<span class="kw">int</span> r=importe;
<span class="kw">while</span>(r) { cout&lt;&lt;which[r]&lt;&lt;<span class="st">" "</span>; r-=which[r]; }</pre>
<div class="tips-list" style="margin-top:12px">
<div class="tip-item"><span class="tic">📐</span><div><strong>DP en 2D</strong>: mochila 0/1 → dp[i][w] = máximo valor con los primeros i objetos y capacidad w.</div></div>
<div class="tip-item"><span class="tic">🗺️</span><div><strong>DP en malla 2D</strong>: dp[i][j] = coste mínimo para llegar a (i,j). dp[i][j] = coste[i][j] + min(dp[i-1][j], dp[i][j-1]).</div></div>
</div>
`,
      },
    ],
  },
];
