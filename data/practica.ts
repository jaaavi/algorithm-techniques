export const PRACTICA: string[] = [

// S1 — AVL
`<div class="met-box">
  <div class="met-title">📋 Metodología para los problemas de AVL</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Necesitas un conjunto dinámico ordenado?</strong> Si insertas/borras y necesitas búsqueda eficiente → usa AVL/Set.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿El problema pide verificar si un árbol es AVL?</strong> DFS post-order: calcula la altura de cada subárbol. Si en algún nodo |FE| &gt; 1, respuesta: NO.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Pide el k-ésimo elemento?</strong> El árbol debe guardar el tamaño de cada subárbol. Con eso, es una búsqueda binaria en O(log n).</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>En C++:</strong> usa el Set AVL del curso directamente. No reimplentes las rotaciones salvo que el enunciado lo exija.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "¿Es este árbol un AVL?"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Dado el siguiente árbol, determina si es un AVL válido.<br>
    <pre class="tree" style="margin-top:8px">    5
   / \\
  3   7
 /     \\
1       9
         \\
         11</pre>
  </div>
  <div class="sp-model"><strong>Modelo:</strong> Calcular la altura de cada nodo en post-order y verificar FE = h(der) − h(izq) ∈ {−1, 0, +1}.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">Post-order</span><span>h(1)=0, h(3): FE=-1 ✓, h(11)=0, h(9): FE=+1 ✓</span></div>
    <div class="trace-step"><span class="tsn">⚠️ Problema</span><span>h(7): izq=-1, der=h(9)=1 → <strong>FE = 2 → ¡DESEQUILIBRADO!</strong></span></div>
    <div class="trace-step"><span class="tsn">Respuesta</span><span>NO es un AVL. El nodo 7 tiene FE=2.</span></div>
  </div>
  <pre class="code"><span class="kw">int</span> <span class="fn">checkAVL</span>(<span class="ty">Node</span>* n) {
    <span class="kw">if</span> (!n) <span class="kw">return</span> -1;
    <span class="kw">int</span> hl = <span class="fn">checkAVL</span>(n-&gt;izq); <span class="kw">if</span> (hl==-2) <span class="kw">return</span> -2;
    <span class="kw">int</span> hr = <span class="fn">checkAVL</span>(n-&gt;der); <span class="kw">if</span> (hr==-2) <span class="kw">return</span> -2;
    <span class="kw">if</span> (abs(hr-hl) &gt; 1) <span class="kw">return</span> -2;
    <span class="kw">return</span> 1 + max(hl, hr);
}</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">¿Es un árbol AVL?</span><span class="hh">Usa checkAVL() recursivo. Un solo recorrido post-order. Comprueba también que sea BST.</span></div>
  <div class="hint-row"><span class="hn">K-ésimo elemento en AVL</span><span class="hh">Si el nodo guarda tamIzq: si k==tamIzq+1 → este nodo; si k≤tamIzq → izquierda; si k&gt;tamIzq+1 → derecha con k−tamIzq−1. O(log n).</span></div>
</div>`,

// S2 — Heaps
`<div class="met-box">
  <div class="met-title">📋 Metodología para los problemas de Heaps</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>Identifica qué es la "prioridad".</strong> ¿Qué elemento necesitas tener siempre disponible? El mínimo → min-heap. El máximo → max-heap.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿Los k mejores/peores?</strong> Min-heap de tamaño k: si el nuevo supera al mínimo del heap, intercambia.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Hay que combinar o procesar en orden?</strong> Inserta todos al heap, extrae repetidamente.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Múltiples criterios de orden?</strong> Usa <code>pair&lt;int,int&gt;</code> o structs con operador &lt; personalizado.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Lo que cuesta sumar"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Tienes los números [4, 3, 2, 6]. Cada vez que unes dos números a y b, el coste es a+b. Encuentra el mínimo coste total.
  </div>
  <div class="sp-model"><strong>Modelo:</strong> Siempre unir los dos más pequeños. Usa un min-heap.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">Inicio</span><span>min-heap = {2, 3, 4, 6}</span></div>
    <div class="trace-step"><span class="tsn">Paso 1</span><span>Extraer 2 y 3 → coste=5. Heap={4,5,6}</span></div>
    <div class="trace-step"><span class="tsn">Paso 2</span><span>Extraer 4 y 5 → coste=14. Heap={6,9}</span></div>
    <div class="trace-step"><span class="tsn">Paso 3</span><span>Extraer 6 y 9 → coste=<strong>29</strong></span></div>
  </div>
  <pre class="code">priority_queue&lt;<span class="kw">int</span>, vector&lt;<span class="kw">int</span>&gt;, greater&lt;<span class="kw">int</span>&gt;&gt; pq;
<span class="kw">for</span> (<span class="kw">int</span> x : nums) pq.push(x);
<span class="kw">long long</span> coste = 0;
<span class="kw">while</span> (pq.size() &gt; 1) {
    <span class="kw">int</span> a=pq.top(); pq.pop(); <span class="kw">int</span> b=pq.top(); pq.pop();
    coste += a+b; pq.push(a+b);
}
cout &lt;&lt; coste;</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Lo que cuesta sumar</span><span class="hh">Patrón Huffman: min-heap, extrae los dos menores, inserta su suma, acumula el coste.</span></div>
  <div class="hint-row"><span class="hn">La ley D'Hondt</span><span class="hh">Max-heap de pares (votos/divisor, partido). En cada escaño: extrae el máximo, asígnalo, vuelve a insertar con divisor+1. Repite k veces.</span></div>
  <div class="hint-row"><span class="hn">Ordenando pacientes</span><span class="hh">Max-heap por gravedad. Simula llegadas y atenciones con PQ.</span></div>
  <div class="hint-row"><span class="hn">Reina del súper</span><span class="hh">PQ global que ordena por "tiempo en que cada caja queda libre". Asigna cada cliente a la caja más rápida.</span></div>
</div>`,

// S3 — Heapsort / IndexPQ
`<div class="met-box">
  <div class="met-title">📋 Metodología — ¿PQ normal o IndexPQ?</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Necesitas actualizar la prioridad de un elemento ya en la PQ?</strong> Sí → IndexPQ. No → PQ normal.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿Elementos tienen un ID fijo?</strong> (nodos de un grafo, índices de array) → Señal de que necesitas IndexPQ.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>Truco para evitar IndexPQ:</strong> reinserta el elemento con la nueva prioridad y marca los "obsoletos". Al extraer, comprueba si está desactualizado y descarta.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>Heapsort:</strong> úsalo cuando necesitas ordenar in-place con garantía O(n log n) en el peor caso.</div></div>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">12 points go to…</span><span class="hh">Simula el sistema de puntuación. Max-heap (o IndexPQ) para mantener el ranking actualizado. Usa lazy deletion si no tienes IndexPQ.</span></div>
  <div class="hint-row"><span class="hn">La batalla de las audiencias</span><span class="hh">Max-heap por audiencia. En cada franja: extrae el max, emítelo, actualiza y reinserta.</span></div>
  <div class="hint-row"><span class="hn">Multitarea</span><span class="hh">k procesadores, n tareas. Min-heap de "cuándo queda libre cada procesador". Asigna la tarea al procesador más libre.</span></div>
  <div class="hint-row"><span class="hn">Tridente de temas candentes</span><span class="hh">Top-3 con actualizaciones. Usa IndexPQ o lazy deletion con map para el valor actual.</span></div>
</div>`,

// S4 — Grafos No Dirigidos
`<div class="met-box">
  <div class="met-title">📋 Metodología — Grafos no dirigidos</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>Modelar primero:</strong> ¿qué son los nodos? ¿qué son las aristas?</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿Cuántas regiones/grupos conectados?</strong> DFS/BFS desde cada nodo no visitado. Cada llamada = 1 componente.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Camino más corto sin pesos?</strong> BFS. Guarda <code>dist[]</code> y <code>prev[]</code> para reconstruir.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>Cuadrícula 2D:</strong> cada celda es un nodo. Usa <code>dx[]={0,0,1,-1}, dy[]={1,-1,0,0}</code>.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Manchas negras" (Flood Fill)</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Cuadrícula 4×4 con celdas 'N' y 'B'. Cuenta grupos conexos de celdas negras (4-vecinos).<pre class="tree" style="margin-top:8px;font-size:12px">N B B N
N N B B
B N B N
B B B N</pre>
  </div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">DFS (0,0)</span><span>Grupo 1: {(0,0),(1,0),(1,1),(2,1)} — tamaño 4.</span></div>
    <div class="trace-step"><span class="tsn">DFS (0,3)</span><span>Grupo 2: tamaño 1.</span></div>
    <div class="trace-step"><span class="tsn">DFS (2,3)</span><span>Grupo 3: {(2,3),(3,3)} — tamaño 2.</span></div>
    <div class="trace-step"><span class="tsn">Resultado</span><span>3 grupos. Tamaño máximo: 4.</span></div>
  </div>
  <pre class="code"><span class="kw">int</span> dx[]={0,0,1,-1}, dy[]={1,-1,0,0};
<span class="kw">int</span> <span class="fn">dfs</span>(vector&lt;string&gt;&amp; g, vector&lt;vector&lt;<span class="kw">bool</span>&gt;&gt;&amp; vis, <span class="kw">int</span> r, <span class="kw">int</span> c) {
    <span class="kw">if</span> (r&lt;0||r&gt;=R||c&lt;0||c&gt;=C||vis[r][c]||g[r][c]!='N') <span class="kw">return</span> 0;
    vis[r][c]=<span class="kw">true</span>; <span class="kw">int</span> sz=1;
    <span class="kw">for</span> (<span class="kw">int</span> d=0;d&lt;4;d++) sz+=<span class="fn">dfs</span>(g,vis,r+dx[d],c+dy[d]);
    <span class="kw">return</span> sz;
}</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Detección de manchas negras</span><span class="hh">DFS flood fill. Cuenta componentes y guarda el tamaño de la más grande.</span></div>
  <div class="hint-row"><span class="hn">Grafo bipartito</span><span class="hh">BFS con 2 colores. Si un vecino tiene el mismo color → NO bipartito.</span></div>
  <div class="hint-row"><span class="hn">Los números de Bacon</span><span class="hh">BFS desde el nodo origen. La distancia BFS es exactamente el número de Bacon.</span></div>
  <div class="hint-row"><span class="hn">Peaje a la sombra</span><span class="hh">0-1 BFS: aristas gratis al frente del deque, aristas de peaje al final.</span></div>
</div>`,

// S5 — Grafos Dirigidos
`<div class="met-box">
  <div class="met-title">📋 Metodología — Dígrafos y orden topológico</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Hay dependencias entre tareas/elementos?</strong> Modela con dígrafo: arista A→B = "A debe ocurrir antes que B".</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿El orden es posible?</strong> Aplica Kahn. Si al final todos los nodos fueron procesados → válido. Si quedan nodos → ciclo → imposible.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Necesitas el camino más largo en un DAG?</strong> Orden topológico + DP.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Alcanzabilidad?</strong> DFS/BFS normal. En dígrafo, la arista u→v solo permite ir de u a v.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Ordenar tareas con dependencias"</div>
  <div class="sp-model"><strong>Modelo:</strong> Dígrafo con aristas 0→2, 1→2, 1→3, 2→4, 3→4. Aplicar Kahn.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">in-degree</span><span>nodo 0:0, nodo 1:0, nodo 2:2, nodo 3:1, nodo 4:2</span></div>
    <div class="trace-step"><span class="tsn">Cola inicial</span><span>[0, 1]</span></div>
    <div class="trace-step"><span class="tsn">Resultado</span><span>Orden: <strong>0, 1, 2, 3, 4</strong> ✓</span></div>
  </div>
  <pre class="code">vector&lt;<span class="kw">int</span>&gt; <span class="fn">kahn</span>(<span class="kw">int</span> V, vector&lt;vector&lt;<span class="kw">int</span>&gt;&gt;&amp; adj) {
    vector&lt;<span class="kw">int</span>&gt; ind(V,0);
    <span class="kw">for</span>(<span class="kw">int</span> u=0;u&lt;V;u++) <span class="kw">for</span>(<span class="kw">int</span> v:adj[u]) ind[v]++;
    queue&lt;<span class="kw">int</span>&gt; q;
    <span class="kw">for</span>(<span class="kw">int</span> i=0;i&lt;V;i++) <span class="kw">if</span>(!ind[i]) q.push(i);
    vector&lt;<span class="kw">int</span>&gt; orden;
    <span class="kw">while</span>(!q.empty()) {
        <span class="kw">int</span> u=q.front(); q.pop(); orden.push_back(u);
        <span class="kw">for</span>(<span class="kw">int</span> v:adj[u]) <span class="kw">if</span>(!--ind[v]) q.push(v);
    }
    <span class="kw">return</span> orden.size()==V ? orden : {};
}</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Ordenando tareas</span><span class="hh">Kahn directo. Si el resultado tiene menos nodos → "Imposible".</span></div>
  <div class="hint-row"><span class="hn">Sistema de inecuaciones</span><span class="hh">x_i &lt; x_j → arista i→j. Kahn da los valores. Si hay ciclo → "No tiene solución".</span></div>
  <div class="hint-row"><span class="hn">Serpientes y Escaleras</span><span class="hh">BFS en grafo de estados. Cada casilla es un nodo. BFS da el mínimo de tiradas.</span></div>
  <div class="hint-row"><span class="hn">La máquina calculadora</span><span class="hh">Evalúa expresiones en un DAG. Orden topológico (DFS post-order).</span></div>
</div>`,

// S6 — Union-Find + ARM
`<div class="met-box">
  <div class="met-title">📋 Metodología — ARM y Union-Find</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Conectar nodos con mínimo coste total?</strong> → ARM. Aristas listadas y pocas → Kruskal. Grafo denso → Prim.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿Dos elementos "en el mismo grupo"?</strong> → Union-Find directamente.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>Kruskal:</strong> ordena aristas por peso, añade si <code>find(u)≠find(v)</code>, une. Para con V-1 aristas.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>Variante bottleneck:</strong> el peso de la última arista añadida es la respuesta.</div></div>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Recorriendo el archipiélago</span><span class="hh">ARM clásico. Kruskal. La respuesta es la suma de pesos del ARM.</span></div>
  <div class="hint-row"><span class="hn">¿Dónde construimos los aeropuertos?</span><span class="hh">Nodo ficticio "cielo" conectado a cada ciudad. ARM sobre este grafo ampliado.</span></div>
  <div class="hint-row"><span class="hn">La autonomía de los coches</span><span class="hh">Minimax path: en el ARM, el camino entre dos nodos tiene el máximo peso mínimo posible.</span></div>
  <div class="hint-row"><span class="hn">Camiones de reparto</span><span class="hh">Lee aristas en orden creciente. Para cuando origen y destino queden en la misma componente.</span></div>
  <div class="hint-row"><span class="hn">Petroleros hundidos</span><span class="hh">Componentes conexas. Las manchas se fusionan si son adyacentes.</span></div>
</div>`,

// S7 — Dijkstra
`<div class="met-box">
  <div class="met-title">📋 Metodología — Caminos mínimos con Dijkstra</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Pesos no negativos y necesitas el camino más corto?</strong> → Dijkstra. ¿Pesos unitarios? → BFS.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>Modela el grafo.</strong> ¿Qué son los nodos? ¿Qué son las aristas? ¿Los pesos son distancias, tiempos, costes?</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Múltiples orígenes?</strong> Inicializa dist[v]=0 para todos e insértalos en la PQ al inicio.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Necesitas reconstruir el camino?</strong> Guarda <code>prev[v]</code>. Al relajar dist[v], actualiza prev[v]=u.</div></div>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Camino al cole</span><span class="hh">Dijkstra estándar. Nodos=cruces, aristas=calles con tiempo.</span></div>
  <div class="hint-row"><span class="hn">La conferencia de paz</span><span class="hh">Dijkstra desde múltiples orígenes simultáneamente.</span></div>
  <div class="hint-row"><span class="hn">Navegando sin teclado</span><span class="hh">Estado como (posición, dirección_actual). Pesos según el criterio del enunciado.</span></div>
  <div class="hint-row"><span class="hn">Ratones en un laberinto</span><span class="hh">BFS si todos los movimientos cuestan 1. Dijkstra si hay costes distintos.</span></div>
</div>`,

// S8 — Greedy I
`<div class="met-box">
  <div class="met-title">📋 Metodología — Algoritmos Voraces</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Cómo reconocer un problema greedy?</strong> La decisión óptima en cada paso no "arruina" las opciones futuras.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>Identifica el criterio de ordenación:</strong> ¿por tiempo de fin? ¿por ratio valor/peso?</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>Ordena y simula:</strong> una vez identificado el criterio, ordena y aplica en un único barrido. O(n log n).</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Cómo saber que funciona?</strong> Exchange argument: intercambiar cualquier par en orden incorrecto empeora el resultado.</div></div>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Planificación de conferencias</span><span class="hh">Selección de actividades clásica. Ordena por fin, selecciona las compatibles.</span></div>
  <div class="hint-row"><span class="hn">Maratón de cine de terror</span><span class="hh">Maximizar películas completas en un tiempo T. Ordenar por fin y seleccionar las compatibles.</span></div>
  <div class="hint-row"><span class="hn">Agujeros en la manguera</span><span class="hh">Cobertura de intervalos: ordena agujeros, pon el parche lo más a la derecha posible.</span></div>
  <div class="hint-row"><span class="hn">Comienza la temporada</span><span class="hh">¿Elementos divisibles o no? Si divisibles → ratio valor/peso.</span></div>
</div>`,

// S9 — Greedy II
`<div class="met-box">
  <div class="met-title">📋 Metodología — Scheduling greedy</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Minimizar tiempo total de espera?</strong> → SPT: ordena por tiempo de proceso ascendente.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿Tareas con deadline y beneficio?</strong> Ordena por beneficio descendente, inserta en la última ranura libre.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Última ranura libre eficientemente?</strong> Union-Find: find(d) = última ranura libre ≤ d.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Múltiples máquinas/servidores?</strong> Min-heap con el tiempo en que cada máquina queda libre.</div></div>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Carreras de coches</span><span class="hh">Identifica si minimizas tiempo total (SPT) o maximizas beneficio con deadline.</span></div>
  <div class="hint-row"><span class="hn">¡En primera línea de playa!</span><span class="hh">Asignación de parcelas o turnos con prioridades y tiempos.</span></div>
  <div class="hint-row"><span class="hn">Telesillas</span><span class="hh">Múltiples telesillas, esquiadores que llegan. Min-heap con tiempo de llegada de cada telesilla.</span></div>
</div>`,

// S10 — Programación Dinámica
`<div class="met-box">
  <div class="met-title">📋 Metodología — Programación Dinámica</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>Define dp[i] con precisión:</strong> "dp[i] = mínimo número de monedas para importe i". Una definición vaga lleva a errores.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>Escribe la recurrencia:</strong> ¿cómo se calcula dp[i] a partir de dp[j] para j &lt; i?</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>Define los casos base:</strong> los valores de dp que conoces sin recurrir a otros.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>Orden de cálculo:</strong> en 1D: de izquierda a derecha. En 2D: fila a fila.</div></div>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Cambio exacto</span><span class="hh">Si pide contar formas distintas: dp[i] += dp[i-c]. Si pide el mínimo: dp[i] = min(dp[i-c]+1).</span></div>
  <div class="hint-row"><span class="hn">Construyendo dianas</span><span class="hh">dp[puntos] = mínimo de lanzamientos. Cada zona es una "moneda". Misma recurrencia.</span></div>
  <div class="hint-row"><span class="hn">Esquivando obras</span><span class="hh">DP en cuadrícula. dp[i][j] = coste[i][j] + min(dp[i-1][j], dp[i][j-1]). Obras → coste infinito.</span></div>
  <div class="hint-row"><span class="hn">¿Por dónde hay que subir?</span><span class="hh">DP en un DAG. Calcula en orden topológico (de abajo arriba).</span></div>
</div>`,

];
