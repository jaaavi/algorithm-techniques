// ─────────────────────────────────────────────────────────────
// SECCIONES PRÁCTICAS — se inyectan en cada lección
// ─────────────────────────────────────────────────────────────

const PRACTICA = [

// ══════════════════════════════════════════════════════════════
// S1 — AVL
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología para los problemas de AVL</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Necesitas un conjunto dinámico ordenado?</strong> Si insertas/borras y necesitas búsqueda eficiente → usa AVL/Set. Si solo ordenas una vez → sort.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿El problema pide verificar si un árbol es AVL?</strong> DFS post-order: calcula la altura de cada subárbol. Si en algún nodo |FE| > 1, respuesta: NO.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Pide el k-ésimo elemento?</strong> El árbol debe guardar el tamaño de cada subárbol. Con eso, es una búsqueda binaria en O(log n).</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>En implementación C++:</strong> usa el Set AVL del curso directamente. No reimplentes las rotaciones salvo que el enunciado lo exija explícitamente.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "¿Es este árbol un AVL?"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Dado el siguiente árbol binario de búsqueda, determina si es un AVL válido.<br>
    <pre class="tree" style="margin-top:8px">    5
   / \\
  3   7
 /     \\
1       9
         \\
         11</pre>
  </div>
  <div class="sp-model"><strong>Modelo:</strong> Calcular la altura de cada nodo en post-order y verificar que el FE = h(der) − h(izq) esté en {−1, 0, +1}.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">Post-order</span><span>h(1)=0, h(3): izq=0,der=-1 → FE=-1 ✓, h(3)=1</span></div>
    <div class="trace-step"><span class="tsn">Post-order</span><span>h(11)=0, h(9): izq=-1,der=0 → FE=+1 ✓, h(9)=1</span></div>
    <div class="trace-step"><span class="tsn">⚠️ Problema</span><span>h(7): izq=-1, der=h(9)=1 → <strong>FE = 1-(-1) = 2 → ¡DESEQUILIBRADO!</strong></span></div>
    <div class="trace-step"><span class="tsn">Respuesta</span><span>NO es un AVL. El nodo 7 tiene FE=2, que viola la propiedad AVL.</span></div>
  </div>
  <pre class="code"><span class="cm">// Retorna la altura del subárbol, o -2 si NO es AVL</span>
<span class="kw">int</span> <span class="fn">checkAVL</span>(<span class="ty">Node</span>* n) {
    <span class="kw">if</span> (!n) <span class="kw">return</span> -1;
    <span class="kw">int</span> hl = <span class="fn">checkAVL</span>(n->izq);  <span class="kw">if</span> (hl==-2) <span class="kw">return</span> -2;
    <span class="kw">int</span> hr = <span class="fn">checkAVL</span>(n->der);  <span class="kw">if</span> (hr==-2) <span class="kw">return</span> -2;
    <span class="kw">if</span> (abs(hr-hl) > 1) <span class="kw">return</span> -2;  <span class="cm">// viola la propiedad</span>
    <span class="kw">return</span> 1 + max(hl, hr);
}
<span class="cm">// Uso: checkAVL(raiz) != -2  →  SÍ es AVL</span></pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row">
    <span class="hn">¿Es un árbol AVL?</span>
    <span class="hh">Usa checkAVL() recursivo que devuelve la altura o −2 si viola la propiedad. Un solo recorrido post-order. Comprueba también que sea BST (clave izq &lt; nodo &lt; clave der).</span>
  </div>
  <div class="hint-row">
    <span class="hn">K-ésimo elemento en AVL</span>
    <span class="hh">Si el nodo guarda <code>tamIzq</code> (tamaño subárbol izquierdo): si k==tamIzq+1 → este nodo; si k≤tamIzq → ir izquierda; si k>tamIzq+1 → ir derecha con k−tamIzq−1. Coste O(log n).</span>
  </div>
</div>`,

// ══════════════════════════════════════════════════════════════
// S2 — Heaps
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología para los problemas de Heaps</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>Identifica qué es la "prioridad".</strong> ¿Qué elemento necesitas tener siempre disponible? El mínimo → min-heap. El máximo → max-heap.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿Los k mejores/peores?</strong> Min-heap de tamaño k: si el nuevo elemento supera al mínimo del heap, intercambia. Al final el heap contiene los k mayores.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Hay que combinar o procesar en orden?</strong> Inserta todos al heap, extrae repetidamente en el orden que necesites.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Múltiples criterios de orden?</strong> Usa <code>pair&lt;int,int&gt;</code> o structs con operador &lt; personalizado en la PQ.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Lo que cuesta sumar" (Merge de mínimo coste)</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Tienes los números [4, 3, 2, 6]. Cada vez que unes dos números <em>a</em> y <em>b</em>, el coste es <em>a+b</em> y el resultado vuelve a la lista. Encuentra el mínimo coste total para quedarte con un único número.
  </div>
  <div class="sp-model"><strong>Modelo:</strong> Siempre unir los dos más pequeños (greedy demostrable). Usa un min-heap: extrae los dos menores, suma su coste, inserta el resultado.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">Inicio</span><span>min-heap = {2, 3, 4, 6}</span></div>
    <div class="trace-step"><span class="tsn">Paso 1</span><span>Extraer 2 y 3 → unir = 5, coste acumulado = 5. Insertar 5. Heap = {4, 5, 6}</span></div>
    <div class="trace-step"><span class="tsn">Paso 2</span><span>Extraer 4 y 5 → unir = 9, coste acumulado = 14. Insertar 9. Heap = {6, 9}</span></div>
    <div class="trace-step"><span class="tsn">Paso 3</span><span>Extraer 6 y 9 → unir = 15, coste acumulado = <strong>29</strong>. Fin.</span></div>
    <div class="trace-step"><span class="tsn">Prueba</span><span>Unir en otro orden: (4+6=10)+(2+3=5)+(10+5=15) → coste=30 &gt; 29. El heap da el óptimo ✓</span></div>
  </div>
  <pre class="code">priority_queue&lt;<span class="kw">int</span>, vector&lt;<span class="kw">int</span>&gt;, greater&lt;<span class="kw">int</span>&gt;&gt; pq; <span class="cm">// min-heap</span>
<span class="kw">for</span> (<span class="kw">int</span> x : nums) pq.push(x);
<span class="kw">long long</span> coste = 0;
<span class="kw">while</span> (pq.size() > 1) {
    <span class="kw">int</span> a = pq.top(); pq.pop();
    <span class="kw">int</span> b = pq.top(); pq.pop();
    coste += a + b;
    pq.push(a + b);
}
cout &lt;&lt; coste;</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Lo que cuesta sumar</span><span class="hh">Patrón Huffman: min-heap, extrae los dos menores, inserta su suma, acumula el coste. Exactamente el ejemplo resuelto arriba.</span></div>
  <div class="hint-row"><span class="hn">Coleccionando cómics</span><span class="hh">Mantén los precios en un min-heap. En cada compra puedes usar un cupón de descuento (lee el enunciado para la regla exacta). Simula con PQ.</span></div>
  <div class="hint-row"><span class="hn">La ley D'Hondt</span><span class="hh">Max-heap de pares (votos/divisor, partido). En cada escaño: extrae el máximo, asígnalo, vuelve a insertar con divisor+1. Repite k veces.</span></div>
  <div class="hint-row"><span class="hn">Las partituras de la orquesta</span><span class="hh">Varios instrumentos con sus momentos de entrada/salida. Simula con PQ ordenada por tiempo. En cada evento decide qué músico actúa.</span></div>
  <div class="hint-row"><span class="hn">Ordenando pacientes en urgencias</span><span class="hh">Max-heap por gravedad. Cuando llega un paciente más grave que el actual, interrumpe. Simula llegadas y atenciones con PQ.</span></div>
  <div class="hint-row"><span class="hn">Reina del súper</span><span class="hh">Múltiples cajas con sus propias colas. Simula con una PQ global que ordena por "tiempo en que cada caja queda libre". Asigna cada cliente a la caja más rápida.</span></div>
  <div class="hint-row"><span class="hn">Unidad Curiosa de Monitorización</span><span class="hh">Top-k más activos con actualizaciones. Min-heap de tamaño k: si el nuevo supera al mínimo del heap → intercambia. Controla cuándo sacar a un elemento.</span></div>
</div>`,

// ══════════════════════════════════════════════════════════════
// S3 — Heapsort / IndexPQ
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología — ¿PQ normal o IndexPQ?</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Necesitas actualizar la prioridad de un elemento ya en la PQ?</strong> Sí → IndexPQ. No → PQ normal.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿Elementos tienen un ID fijo?</strong> (nodos de un grafo, índices de array, IDs de entidades) → Señal de que necesitas IndexPQ.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>Truco para evitar IndexPQ:</strong> si las actualizaciones son solo decreaseKey, puedes reinsertar el elemento con la nueva prioridad y marcar los "obsoletos". Al extraer, comprueba si está desactualizado y descarta.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>Heapsort:</strong> úsalo cuando necesitas ordenar un array in-place con garantía O(n log n) en el peor caso (Quicksort puede ser O(n²)).</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Top-3 con actualizaciones"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Hay 5 temas con popularidad inicial [10, 4, 7, 2, 8]. Llegan eventos: "+3 al tema 2", "+5 al tema 4". Tras cada evento, muestra el top-3.
  </div>
  <div class="sp-model"><strong>Modelo:</strong> IndexPQ (max) indexada por ID del tema. decreaseKey con valor negado (o maxIPQ del curso). Alternativamente, PQ con lazy deletion.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">Inicio</span><span>IPQ: {(10,0),(8,4),(7,2),(4,1),(2,3)}. Top-3: temas 0,4,2.</span></div>
    <div class="trace-step"><span class="tsn">+3 al tema 2</span><span>pop[2]=7+3=10. increaseKey(2,10). IPQ: {(10,0),(10,2),(8,4),...}. Top-3: temas 0,2,4.</span></div>
    <div class="trace-step"><span class="tsn">+5 al tema 4</span><span>pop[4]=8+5=13. increaseKey(4,13). IPQ: {(13,4),(10,0),(10,2),...}. Top-3: temas 4,0,2.</span></div>
  </div>
  <pre class="code"><span class="cm">// Truco con PQ normal + lazy deletion (sin IndexPQ)</span>
map&lt;<span class="kw">int</span>,<span class="kw">int</span>&gt; pop;  <span class="cm">// pop[id] = popularidad actual</span>
priority_queue&lt;pair&lt;<span class="kw">int,int</span>&gt;&gt; pq;  <span class="cm">// max-heap {popularidad, id}</span>

<span class="cm">// Al actualizar: reinsertar con nueva prioridad</span>
<span class="kw">void</span> <span class="fn">update</span>(<span class="kw">int</span> id, <span class="kw">int</span> delta) {
    pop[id] += delta;
    pq.push({pop[id], id});  <span class="cm">// el viejo queda "obsoleto"</span>
}

<span class="cm">// Al consultar top-k: descartar obsoletos</span>
<span class="kw">while</span> (!pq.empty()) {
    <span class="kw">auto</span> [p, id] = pq.top();
    <span class="kw">if</span> (p != pop[id]) { pq.pop(); <span class="kw">continue</span>; } <span class="cm">// obsoleto</span>
    <span class="cm">// este es válido, procesarlo</span>
    <span class="kw">break</span>;
}</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">12 points go to…</span><span class="hh">Simula el sistema de puntuación Eurovision. Max-heap (o IndexPQ) para mantener el ranking actualizado tras cada votación. Usa lazy deletion si no tienes IndexPQ.</span></div>
  <div class="hint-row"><span class="hn">La batalla de las audiencias</span><span class="hh">Programa con mayor audiencia en cada franja. Max-heap por audiencia. En cada franja: extrae el max, emítelo, actualiza su audiencia para la siguiente franja y reinséctalo.</span></div>
  <div class="hint-row"><span class="hn">Multitarea</span><span class="hh">k procesadores, n tareas con tiempo de llegada y duración. Simula con un min-heap de "cuándo queda libre cada procesador". Asigna la tarea que llega al procesador más libre.</span></div>
  <div class="hint-row"><span class="hn">Pájaros en vuelo</span><span class="hh">Posiciones de pájaros que cambian. IndexPQ con posición como clave. En cada instante: decreaseKey/increaseKey según el movimiento. Responde a consultas sobre el más cercano/lejano.</span></div>
  <div class="hint-row"><span class="hn">Tridente de temas candentes</span><span class="hh">Top-3 con actualizaciones. Exactamente el ejemplo resuelto. Usa IndexPQ o lazy deletion con map para el valor actual.</span></div>
  <div class="hint-row"><span class="hn">Volando drones</span><span class="hh">Drones con batería que se consume. Min-heap por batería restante para saber cuál cargar primero. Simula eventos de vuelo y carga.</span></div>
</div>`,

// ══════════════════════════════════════════════════════════════
// S4 — Grafos No Dirigidos
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología — Grafos no dirigidos</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>Modelar primero:</strong> ¿qué son los nodos? ¿qué son las aristas? A veces los nodos son casillas de una cuadrícula, personas, cuentas, etc.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿Cuántas regiones/grupos conectados?</strong> DFS/BFS desde cada nodo no visitado. Cada llamada = 1 componente. Cuenta las llamadas.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Camino más corto sin pesos?</strong> BFS. La distancia de un nodo es el número de aristas al origen. Guarda <code>dist[]</code> y <code>prev[]</code> para reconstruir.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>Cuadrícula 2D:</strong> cada celda es un nodo, sus vecinos son las 4 (u 8) celdas adyacentes. Usa arrays de dirección: <code>dx[]={0,0,1,-1}, dy[]={1,-1,0,0}</code>.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Manchas negras" (Flood Fill)</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Dada una cuadrícula 4×4 con celdas 'N' (negra) y 'B' (blanca), cuenta el número de grupos conexos de celdas negras (conectividad 4-vecinos).
    <pre class="tree" style="margin-top:8px;font-size:12px">N B B N
N N B B
B N B N
B B B N</pre>
  </div>
  <div class="sp-model"><strong>Modelo:</strong> Grafo implícito. Nodos = celdas negras. Aristas = pares de celdas negras adyacentes. Contar componentes conexas.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">DFS (0,0)</span><span>Visita (0,0)→(1,0)→(1,1)→(2,1). Ningún vecino más. Grupo 1: tamaño 4.</span></div>
    <div class="trace-step"><span class="tsn">DFS (0,3)</span><span>(0,3) no tiene vecinos negros adyacentes. Grupo 2: tamaño 1.</span></div>
    <div class="trace-step"><span class="tsn">DFS (2,3)</span><span>Visita (2,3)→(3,3). Grupo 3: tamaño 2.</span></div>
    <div class="trace-step"><span class="tsn">Resultado</span><span>3 grupos. Tamaño máximo: 4.</span></div>
  </div>
  <pre class="code"><span class="kw">int</span> dx[]={0,0,1,-1}, dy[]={1,-1,0,0};

<span class="kw">int</span> <span class="fn">dfs</span>(vector&lt;string&gt;& g, vector&lt;vector&lt;<span class="kw">bool</span>&gt;&gt;& vis, <span class="kw">int</span> r, <span class="kw">int</span> c) {
    <span class="kw">if</span> (r&lt;0||r&gt;=R||c&lt;0||c&gt;=C||vis[r][c]||g[r][c]!='N') <span class="kw">return</span> 0;
    vis[r][c] = <span class="kw">true</span>;
    <span class="kw">int</span> sz = 1;
    <span class="kw">for</span> (<span class="kw">int</span> d=0; d&lt;4; d++) sz += <span class="fn">dfs</span>(g, vis, r+dx[d], c+dy[d]);
    <span class="kw">return</span> sz;
}
<span class="kw">int</span> grupos=0, maxGrupo=0;
<span class="kw">for</span> (<span class="kw">int</span> i=0;i&lt;R;i++) <span class="kw">for</span> (<span class="kw">int</span> j=0;j&lt;C;j++)
    <span class="kw">if</span> (!vis[i][j] && g[i][j]=='N') {
        maxGrupo = max(maxGrupo, <span class="fn">dfs</span>(g,vis,i,j));
        grupos++;
    }</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Detección de manchas negras</span><span class="hh">Exactamente el ejemplo de arriba. DFS flood fill. Cuenta componentes y guarda el tamaño de la más grande.</span></div>
  <div class="hint-row"><span class="hn">Grafo bipartito</span><span class="hh">BFS con 2 colores. Asigna color 0 al origen. Cada vecino recibe el color contrario. Si un vecino ya tiene el mismo color → NO bipartito. Devuelve false.</span></div>
  <div class="hint-row"><span class="hn">Árboles libres</span><span class="hh">Un grafo conexo con exactamente V-1 aristas y sin ciclos es un árbol libre. Verifica: (1) el grafo es conexo (DFS llega a todos), (2) no hay ciclos (DFS: si alcanzas un nodo ya visitado que no es el padre → hay ciclo).</span></div>
  <div class="hint-row"><span class="hn">Los números de Bacon</span><span class="hh">BFS desde Kevin Bacon (o desde el nodo origen pedido). La distancia BFS al nodo destino es exactamente el número de Bacon. Si no hay camino → "infinito" o el mensaje de error del enunciado.</span></div>
  <div class="hint-row"><span class="hn">¡Las noticias vuelan!</span><span class="hh">BFS en grafo de contactos. La respuesta es el nivel BFS del nodo destino. Ojo: el grafo puede ser grande, usa lista de adyacencia y mapa si los IDs no son numéricos.</span></div>
  <div class="hint-row"><span class="hn">Los amigos de mis amigos</span><span class="hh">Dos personas están en el mismo grupo si hay un camino. Componentes conexas con DFS o Union-Find. La pregunta suele ser: ¿están en la misma componente? → find(a)==find(b).</span></div>
  <div class="hint-row"><span class="hn">Peaje a la sombra</span><span class="hh">BFS pero con dos tipos de aristas: gratis y de peaje. Usa 0-1 BFS (deque en lugar de cola: aristas gratis al frente, aristas de peaje al final) para encontrar el mínimo número de peajes.</span></div>
  <div class="hint-row"><span class="hn">Un nodo muy muy lejano</span><span class="hh">BFS desde todos los nodos "fuente" simultáneamente. O: BFS desde un nodo arbitrario, el nodo más lejano es candidato; BFS desde ese nodo, el más lejano es la respuesta (diámetro del árbol/grafo).</span></div>
</div>`,

// ══════════════════════════════════════════════════════════════
// S5 — Grafos Dirigidos
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología — Dígrafos y orden topológico</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Hay dependencias entre tareas/elementos?</strong> Modela con un dígrafo: arista A→B significa "A debe ocurrir antes que B".</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿El orden es posible?</strong> Aplica Kahn. Si al final todos los nodos fueron procesados → hay orden válido. Si quedan nodos con in-degree &gt; 0 → hay ciclo → imposible.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Necesitas el camino más largo en un DAG?</strong> Orden topológico + DP. dp[v] = max(dp[u] + w(u,v)) para toda arista u→v.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Alcanzabilidad desde un nodo?</strong> DFS/BFS normal en el dígrafo. Recuerda: en un dígrafo, la arista u→v solo permite ir de u a v.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Ordenar tareas con dependencias"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Tienes 5 tareas (0-4). Las restricciones son: 0 antes de 2, 1 antes de 2, 1 antes de 3, 2 antes de 4, 3 antes de 4. Encuentra un orden válido de ejecución.
  </div>
  <div class="sp-model"><strong>Modelo:</strong> Dígrafo con aristas 0→2, 1→2, 1→3, 2→4, 3→4. Aplicar Kahn.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">in-degree</span><span>nodo 0:0, nodo 1:0, nodo 2:2, nodo 3:1, nodo 4:2</span></div>
    <div class="trace-step"><span class="tsn">Cola inicial</span><span>[0, 1]  (in-degree = 0)</span></div>
    <div class="trace-step"><span class="tsn">Procesar 0</span><span>Reducir in-degree de 2 → queda 1. Cola: [1]</span></div>
    <div class="trace-step"><span class="tsn">Procesar 1</span><span>Reducir in-degree de 2 → 0 (añadir). Reducir in-degree de 3 → 0 (añadir). Cola: [2, 3]</span></div>
    <div class="trace-step"><span class="tsn">Procesar 2</span><span>Reducir in-degree de 4 → 1. Cola: [3]</span></div>
    <div class="trace-step"><span class="tsn">Procesar 3</span><span>Reducir in-degree de 4 → 0 (añadir). Cola: [4]</span></div>
    <div class="trace-step"><span class="tsn">Resultado</span><span>Orden: <strong>0, 1, 2, 3, 4</strong>. Procesados 5/5 → No hay ciclo ✓</span></div>
  </div>
  <pre class="code">vector&lt;<span class="kw">int</span>&gt; <span class="fn">kahn</span>(<span class="kw">int</span> V, vector&lt;vector&lt;<span class="kw">int</span>&gt;&gt;& adj) {
    vector&lt;<span class="kw">int</span>&gt; ind(V,0);
    <span class="kw">for</span>(<span class="kw">int</span> u=0;u&lt;V;u++) <span class="kw">for</span>(<span class="kw">int</span> v:adj[u]) ind[v]++;
    queue&lt;<span class="kw">int</span>&gt; q;
    <span class="kw">for</span>(<span class="kw">int</span> i=0;i&lt;V;i++) <span class="kw">if</span>(!ind[i]) q.push(i);
    vector&lt;<span class="kw">int</span>&gt; orden;
    <span class="kw">while</span>(!q.empty()) {
        <span class="kw">int</span> u=q.front(); q.pop(); orden.push_back(u);
        <span class="kw">for</span>(<span class="kw">int</span> v:adj[u]) <span class="kw">if</span>(!--ind[v]) q.push(v);
    }
    <span class="kw">return</span> orden.size()==V ? orden : {}; <span class="cm">// vacío = hay ciclo</span>
}</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Ordenando tareas</span><span class="hh">Kahn directo. Lee las dependencias, construye el dígrafo, ejecuta Kahn. Si el resultado tiene menos nodos que el total → "Imposible".</span></div>
  <div class="hint-row"><span class="hn">Sistema de inecuaciones</span><span class="hh">x_i &lt; x_j → arista i→j. Kahn da los valores (cada nodo recibe el valor = nivel en el topológico). Si hay ciclo → "No tiene solución".</span></div>
  <div class="hint-row"><span class="hn">Paella los jueves</span><span class="hh">Dependencias de ingredientes/pasos. Kahn. Si algún paso depende de sí mismo (ciclo) → imposible preparar el plato.</span></div>
  <div class="hint-row"><span class="hn">El Necronomicón</span><span class="hh">¿Es alcanzable el conocimiento prohibido desde el punto de partida? DFS desde el nodo fuente. Si el destino es alcanzable → "Peligro".</span></div>
  <div class="hint-row"><span class="hn">Serpientes y Escaleras</span><span class="hh">BFS en grafo de estados. Nodo = casilla actual. Arista = al tirar el dado, puedes ir a casilla+1..+6, luego aplicar serpiente/escalera. BFS da el mínimo de tiradas.</span></div>
  <div class="hint-row"><span class="hn">La máquina calculadora</span><span class="hh">Evalúa expresiones en un DAG. Orden topológico (DFS post-order). El valor de cada nodo se calcula a partir de los valores ya calculados de sus dependencias.</span></div>
  <div class="hint-row"><span class="hn">Juego de Transformación Modular</span><span class="hh">BFS/DFS para encontrar si hay camino entre dos valores aplicando las transformaciones. Los nodos son los valores posibles, las aristas son las operaciones.</span></div>
</div>`,

// ══════════════════════════════════════════════════════════════
// S6 — Union-Find + ARM
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología — ARM y Union-Find</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿El problema pide conectar nodos con mínimo coste total?</strong> → ARM. Si las aristas están todas listadas y son pocas → Kruskal. Si el grafo es denso o se genera implícitamente → Prim.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿El problema pide saber si dos elementos "están en el mismo grupo"?</strong> → Union-Find directamente, sin necesidad de ARM completo.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>Kruskal:</strong> ordena aristas por peso, añade si <code>find(u)≠find(v)</code>, une con <code>unite(u,v)</code>. Para cuando tienes V-1 aristas.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>Variante:</strong> "máximo peso mínimo" (bottleneck) → Kruskal normal, el peso de la última arista añadida es la respuesta.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Conectar islas con cable mínimo"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> 5 islas (0-4). Costes de cable posibles: 0-1(4), 0-2(1), 1-2(2), 1-3(5), 2-3(8), 2-4(3), 3-4(6). Conecta todas con el mínimo cable total.
  </div>
  <div class="sp-model"><strong>Modelo:</strong> Grafo ponderado no dirigido. Aplicar Kruskal: ordenar aristas y añadir si no forman ciclo.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">Ordenar</span><span>0-2(1), 1-2(2), 2-4(3), 0-1(4), 1-3(5), 3-4(6), 2-3(8)</span></div>
    <div class="trace-step"><span class="tsn">0-2 (w=1)</span><span>find(0)≠find(2) → AÑADIR. UF: {0,2},{1},{3},{4}. Peso=1</span></div>
    <div class="trace-step"><span class="tsn">1-2 (w=2)</span><span>find(1)≠find(2) → AÑADIR. UF: {0,1,2},{3},{4}. Peso=3</span></div>
    <div class="trace-step"><span class="tsn">2-4 (w=3)</span><span>find(2)≠find(4) → AÑADIR. UF: {0,1,2,4},{3}. Peso=6</span></div>
    <div class="trace-step"><span class="tsn">0-1 (w=4)</span><span>find(0)==find(1) → SALTAR (formaría ciclo)</span></div>
    <div class="trace-step"><span class="tsn">1-3 (w=5)</span><span>find(1)≠find(3) → AÑADIR. UF: {0,1,2,3,4}. Peso=<strong>11</strong>. ¡4 aristas, listo!</span></div>
  </div>
  <pre class="code"><span class="cm">// Aristas como vector de tuplas {peso, u, v}</span>
sort(aristas.begin(), aristas.end());
<span class="ty">UF</span> uf(V);
<span class="kw">int</span> pesoARM = 0, aristasUsadas = 0;
<span class="kw">for</span> (<span class="kw">auto</span> [w, u, v] : aristas) {
    <span class="kw">if</span> (!uf.<span class="fn">mismoConj</span>(u, v)) {
        uf.<span class="fn">unite</span>(u, v);
        pesoARM += w;
        <span class="kw">if</span> (++aristasUsadas == V-1) <span class="kw">break</span>;
    }
}
<span class="cm">// Si aristasUsadas < V-1 → el grafo no es conexo</span></pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Recorriendo el archipiélago</span><span class="hh">ARM clásico. Nodos=islas, aristas=rutas posibles con su coste. Kruskal. La respuesta es la suma de pesos del ARM.</span></div>
  <div class="hint-row"><span class="hn">¿Dónde construimos los aeropuertos?</span><span class="hh">Añade un nodo ficticio "cielo" conectado a cada ciudad con el coste de construir un aeropuerto. ARM sobre este grafo ampliado = mínimo coste de conectar todo (con aeropuertos + carreteras).</span></div>
  <div class="hint-row"><span class="hn">La autonomía de los coches</span><span class="hh">Minimax path: el "coste" de ir de A a B es el máximo peso de la ruta mínima. En el ARM, el camino entre dos nodos tiene el máximo peso mínimo posible (propiedad del ARM).</span></div>
  <div class="hint-row"><span class="hn">Camiones de reparto</span><span class="hh">Union-Find sin ARM. Lee las rutas en orden de peso creciente. Para cuando el origen y el destino queden en la misma componente. El peso de esa arista es la respuesta (bottleneck mínimo).</span></div>
  <div class="hint-row"><span class="hn">Petroleros hundidos</span><span class="hh">Componentes conexas con Union-Find o DFS. Las manchas de petróleo se fusionan si son adyacentes. Cuenta el número de manchas distintas al final.</span></div>
</div>`,

// ══════════════════════════════════════════════════════════════
// S7 — Dijkstra
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología — Caminos mínimos con Dijkstra</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Pesos no negativos y necesitas el camino más corto?</strong> → Dijkstra. ¿Pesos unitarios? → BFS es suficiente y más rápido.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>Modela el grafo correctamente.</strong> ¿Qué son los nodos? ¿Qué son las aristas? ¿Los pesos son distancias, tiempos, costes? A veces el grafo es implícito (cuadrícula, estados).</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Múltiples orígenes?</strong> Inicializa dist[v]=0 para todos los orígenes e insértalos todos en la PQ al inicio.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Necesitas reconstruir el camino?</strong> Guarda un array <code>prev[v]</code>. Al relajar dist[v], actualiza prev[v]=u. Reconstruye siguiendo prev desde el destino.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Ruta más barata entre ciudades"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> 5 ciudades (0-4). Carreteras: 0→1(10), 0→3(5), 1→2(1), 1→3(2), 2→4(4), 3→1(3), 3→2(9), 3→4(2), 4→2(6), 4→0(7). Distancia mínima desde ciudad 0 a todas las demás.
  </div>
  <div class="sp-model"><strong>Modelo:</strong> Dígrafo ponderado. Dijkstra desde nodo 0.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">Inicio</span><span>dist=[0,∞,∞,∞,∞]. PQ={(0,nodo0)}</span></div>
    <div class="trace-step"><span class="tsn">Extraer (0,0)</span><span>Relajar 0→1: dist[1]=10. Relajar 0→3: dist[3]=5. PQ={(5,3),(10,1)}</span></div>
    <div class="trace-step"><span class="tsn">Extraer (5,3)</span><span>Relajar 3→1: dist[1]=min(10,5+3)=<b>8</b>. Relajar 3→2: dist[2]=14. Relajar 3→4: dist[4]=7. PQ={(7,4),(8,1),(10,1*),(14,2)}</span></div>
    <div class="trace-step"><span class="tsn">Extraer (7,4)</span><span>Relajar 4→2: dist[2]=min(14,7+6)=<b>13</b>. 4→0: 7+7=14 &gt; 0. PQ={(8,1),(10,1*),(13,2),(14,2*)}</span></div>
    <div class="trace-step"><span class="tsn">Extraer (8,1)</span><span>Relajar 1→2: dist[2]=min(13,8+1)=<b>9</b>. Relajar 1→3: 8+2=10 &gt; 5. PQ={(9,2),(10,1*),(13,2*),(14,2*)}</span></div>
    <div class="trace-step"><span class="tsn">Resultado</span><span>dist = [<b>0, 8, 9, 5, 7</b>]</span></div>
  </div>
  <pre class="code">vector&lt;<span class="kw">int</span>&gt; <span class="fn">dijkstra</span>(<span class="kw">int</span> s, <span class="kw">int</span> V, vector&lt;pair&lt;<span class="kw">int,int</span>&gt;&gt; adj[]) {
    vector&lt;<span class="kw">int</span>&gt; dist(V, <span class="ty">INT_MAX</span>);
    priority_queue&lt;pair&lt;<span class="kw">int,int</span>&gt;,vector&lt;pair&lt;<span class="kw">int,int</span>&gt;&gt;,greater&lt;&gt;&gt; pq;
    dist[s]=0; pq.push({0,s});
    <span class="kw">while</span> (!pq.empty()) {
        <span class="kw">auto</span> [d,u] = pq.top(); pq.pop();
        <span class="kw">if</span> (d &gt; dist[u]) <span class="kw">continue</span>; <span class="cm">// obsoleto</span>
        <span class="kw">for</span> (<span class="kw">auto</span> [v,w] : adj[u])
            <span class="kw">if</span> (dist[u]+w &lt; dist[v]) { dist[v]=dist[u]+w; pq.push({dist[v],v}); }
    }
    <span class="kw">return</span> dist;
}</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Camino al cole</span><span class="hh">Dijkstra estándar en un mapa de calles. Nodos=cruces, aristas=calles con tiempo. Si hay sentido único, usa dígrafo.</span></div>
  <div class="hint-row"><span class="hn">¿Cuál es el mejor camino?</span><span class="hh">Puede haber múltiples criterios (tiempo y coste). Usa el estado (nodo, combustible) o Dijkstra con estado extendido si hay restricciones adicionales.</span></div>
  <div class="hint-row"><span class="hn">La conferencia de paz</span><span class="hh">Dijkstra desde múltiples orígenes (todos los países en conflicto) simultáneamente. Inicializa dist[v]=0 para todos los orígenes e insértalos en la PQ al inicio.</span></div>
  <div class="hint-row"><span class="hn">La poción de Válgamel</span><span class="hh">Dijkstra con estado: (posición, ingredientes_recogidos). El nodo es un par. El grafo de estados puede ser grande pero manejable si los ingredientes son pocos.</span></div>
  <div class="hint-row"><span class="hn">Navegando sin teclado</span><span class="hh">El coste puede no ser la distancia sino el número de giros, cambios de dirección, etc. Modela el estado como (posición, dirección_actual) y asigna pesos según el criterio.</span></div>
  <div class="hint-row"><span class="hn">RapidEats</span><span class="hh">Dijkstra en grafo de calles. Posiblemente con restricciones de tiempo o capacidad. Lee bien el enunciado para identificar qué minimizar.</span></div>
  <div class="hint-row"><span class="hn">Ratones en un laberinto</span><span class="hh">BFS si todos los movimientos cuestan 1. Dijkstra si hay costes distintos. Nodos=casillas del laberinto. Ojo con las paredes (no son nodos o sus aristas tienen coste infinito).</span></div>
</div>`,

// ══════════════════════════════════════════════════════════════
// S8 — Greedy I
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología — Algoritmos Voraces</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Cómo reconocer un problema greedy?</strong> La decisión óptima en cada paso no "arruina" las opciones futuras. Suele haber un único criterio de ordenación (por tiempo de fin, por ratio, por peso, etc.).</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>Identifica el criterio de ordenación:</strong> ¿por tiempo de fin? (actividades) ¿por ratio valor/peso? (mochila real) ¿por el criterio que "libera más recursos"?</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>Ordena y simula:</strong> una vez identificado el criterio, ordena y aplica la selección voraz en un único barrido. Coste típico O(n log n) por el sort.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Cómo saber que funciona?</strong> Exchange argument: si intercambias cualquier par en orden incorrecto, el resultado empeora. Eso demuestra que el orden elegido es óptimo.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Planificación de conferencias"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Tienes una sala y 6 conferencias con horarios: A(1-4), B(3-5), C(0-6), D(5-7), E(3-9), F(6-10). Maximiza el número de conferencias que puedes dar.
  </div>
  <div class="sp-model"><strong>Modelo:</strong> Selección de actividades. Ordenar por tiempo de fin. Seleccionar la primera compatible en cada paso.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">Ordenar por fin</span><span>A(1-4), B(3-5), C(0-6), D(5-7), E(3-9), F(6-10)</span></div>
    <div class="trace-step"><span class="tsn">Seleccionar A</span><span>A(1-4): primera, siempre se elige. Fin actual = 4.</span></div>
    <div class="trace-step"><span class="tsn">B(3-5)</span><span>Inicio 3 &lt; fin actual 4 → incompatible, SALTAR.</span></div>
    <div class="trace-step"><span class="tsn">C(0-6)</span><span>Inicio 0 &lt; fin actual 4 → incompatible, SALTAR.</span></div>
    <div class="trace-step"><span class="tsn">Seleccionar D</span><span>D(5-7): inicio 5 ≥ fin actual 4 → compatible, ELEGIR. Fin actual = 7.</span></div>
    <div class="trace-step"><span class="tsn">E(3-9)</span><span>Inicio 3 &lt; fin actual 7 → incompatible, SALTAR.</span></div>
    <div class="trace-step"><span class="tsn">Seleccionar F</span><span>F(6-10): inicio 6 &lt; 7 → incompatible, SALTAR. → Solo A y D → <strong>2 conferencias</strong>... espera, F(6-10): 6 &lt; 7 → saltar. Respuesta: A, D → 2 conferencias.</span></div>
  </div>
  <pre class="code">sort(acts.begin(), acts.end(),
     [](<span class="kw">auto</span>& a, <span class="kw">auto</span>& b){ <span class="kw">return</span> a.fin &lt; b.fin; });
<span class="kw">int</span> count=0, finUltima=-1;
<span class="kw">for</span> (<span class="kw">auto</span>& a : acts) {
    <span class="kw">if</span> (a.inicio &gt;= finUltima) {
        count++;
        finUltima = a.fin;
    }
}
cout &lt;&lt; count;</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Planificación de conferencias</span><span class="hh">Selección de actividades clásica. Ordena por fin, selecciona las compatibles. Si el enunciado pide los nombres, guárdalos al seleccionar.</span></div>
  <div class="hint-row"><span class="hn">Maratón de cine de terror</span><span class="hh">Variante: maximizar el número de películas completas que puedes ver en un tiempo T. Misma idea: ordenar por fin y seleccionar las compatibles.</span></div>
  <div class="hint-row"><span class="hn">Agujeros en la manguera</span><span class="hh">Cobertura de intervalos: pon parches de longitud L para cubrir todos los agujeros con el mínimo número de parches. Greedy: ordena agujeros, pon el parche lo más a la derecha posible para cubrir el siguiente no cubierto.</span></div>
  <div class="hint-row"><span class="hn">Comienza la temporada</span><span class="hh">Posiblemente mochila real (fraccional) o selección de actividades. Lee bien si los elementos son divisibles o no. Si son divisibles → ratio valor/peso.</span></div>
  <div class="hint-row"><span class="hn">¡Nos invaden!</span><span class="hh">Puede ser una variante de cobertura o de ruta en carretera (avanzar lo máximo posible). Identifica si el criterio es "cubrir más terreno" o "llegar antes".</span></div>
</div>`,

// ══════════════════════════════════════════════════════════════
// S9 — Greedy II
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología — Scheduling greedy</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>¿Minimizar tiempo total de espera/en sistema?</strong> → SPT: ordena por tiempo de proceso ascendente. Demostrable por exchange argument.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>¿Tareas con deadline y beneficio?</strong> Ordena por beneficio descendente. Para cada tarea, intenta insertar en la última ranura libre antes de su deadline.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>¿Cómo encontrar la última ranura libre?</strong> Array <code>libre[]</code>: si libre[d] está ocupada, busca libre[d-1], libre[d-2]... Para eficiencia usa Union-Find: find(d) = última ranura libre ≤ d.</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>¿Múltiples máquinas/servidores?</strong> Min-heap con el tiempo en que cada máquina queda libre. Asigna la próxima tarea a la que quede libre antes.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Minimizar tiempo de espera en una cola"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> 5 clientes llegan a un banco. Sus tiempos de servicio son [3, 1, 4, 1, 5]. El banco sirve de uno en uno. ¿En qué orden atenderlos para minimizar el tiempo total de espera?
  </div>
  <div class="sp-model"><strong>Modelo:</strong> SPT — ordenar por tiempo de servicio ascendente.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">Orden SPT</span><span>Tiempos ordenados: [1, 1, 3, 4, 5]</span></div>
    <div class="trace-step"><span class="tsn">Tiempos en sistema</span><span>Cliente 1: espera 0, sale en t=1. Cliente 2: espera 1, sale en t=2. Cliente 3: espera 2, sale en t=5. Cliente 4: espera 5, sale en t=9. Cliente 5: espera 9, sale en t=14.</span></div>
    <div class="trace-step"><span class="tsn">Suma SPT</span><span>1 + 2 + 5 + 9 + 14 = <strong>31</strong></span></div>
    <div class="trace-step"><span class="tsn">Orden original</span><span>[3,1,4,1,5] → tiempos en sistema: 3, 4, 8, 9, 14 → suma = <strong>38</strong> (peor)</span></div>
    <div class="trace-step"><span class="tsn">Conclusión</span><span>SPT es óptimo. Ahorra 7 unidades de tiempo de espera total.</span></div>
  </div>
  <pre class="code"><span class="cm">// SPT: simplemente ordenar y calcular</span>
sort(tiempos.begin(), tiempos.end());
<span class="kw">long long</span> sumaTiempos=0, acum=0;
<span class="kw">for</span> (<span class="kw">int</span> t : tiempos) { acum+=t; sumaTiempos+=acum; }
cout &lt;&lt; sumaTiempos;

<span class="cm">// Deadline scheduling con Union-Find para ranuras</span>
sort(tareas.begin(), tareas.end(),
     [](<span class="kw">auto</span>& a, <span class="kw">auto</span>& b){ <span class="kw">return</span> a.beneficio &gt; b.beneficio; });
<span class="ty">UF</span> uf(maxDeadline+1);
<span class="kw">int</span> ganancia=0;
<span class="kw">for</span> (<span class="kw">auto</span>& t : tareas) {
    <span class="kw">int</span> slot = uf.<span class="fn">find</span>(t.deadline);
    <span class="kw">if</span> (slot &gt; 0) { ganancia+=t.beneficio; uf.<span class="fn">unite</span>(slot, slot-1); }
}</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Carreras de coches</span><span class="hh">Probablemente scheduling de equipos en circuitos. Identifica si minimizas tiempo total (SPT) o maximizas beneficio con deadline. Lee el enunciado con cuidado.</span></div>
  <div class="hint-row"><span class="hn">El alienígena infiltrado</span><span class="hh">Puede ser detección de anomalías en una secuencia. Piensa en ordenar por algún criterio y detectar el elemento "fuera de lugar".</span></div>
  <div class="hint-row"><span class="hn">¡En primera línea de playa!</span><span class="hh">Asignación de parcelas o turnos. Si hay prioridades y tiempos → SPT o deadline scheduling según el objetivo (minimizar espera vs maximizar beneficio).</span></div>
  <div class="hint-row"><span class="hn">Necesitamos agua</span><span class="hh">Posiblemente cobertura de intervalos o scheduling con recursos limitados. Si tienes k fuentes y n puntos que cubrir → k servidores, min-heap para asignar el más libre.</span></div>
  <div class="hint-row"><span class="hn">Telesillas</span><span class="hh">Múltiples telesillas (servidores), esquiadores que llegan. Min-heap con tiempo de llegada de cada telesilla. Asigna cada esquiador al telesilla que llegue antes que él o espere menos.</span></div>
</div>`,

// ══════════════════════════════════════════════════════════════
// S10 — Programación Dinámica
// ══════════════════════════════════════════════════════════════
`<div class="met-box">
  <div class="met-title">📋 Metodología — Programación Dinámica</div>
  <div class="met-step"><span class="ms-n">1</span><div><strong>Define dp[i] con precisión:</strong> ¿qué significa exactamente? "dp[i] = mínimo número de monedas para importe i". Una definición vaga lleva a errores.</div></div>
  <div class="met-step"><span class="ms-n">2</span><div><strong>Escribe la recurrencia:</strong> ¿cómo se calcula dp[i] a partir de dp[j] para j &lt; i? Piensa: "la última decisión fue..." y construye desde ahí.</div></div>
  <div class="met-step"><span class="ms-n">3</span><div><strong>Define los casos base:</strong> los valores de dp que conoces sin recurrir a otros (dp[0]=0, dp[1]=1, etc.).</div></div>
  <div class="met-step"><span class="ms-n">4</span><div><strong>Determina el orden de cálculo:</strong> asegúrate de que dp[i] se calcula después de todos los dp[j] que necesita. En 1D: de izquierda a derecha. En 2D: fila a fila.</div></div>
</div>

<div class="solved">
  <div class="solved-title">✏️ Ejemplo resuelto: "Cambio exacto"</div>
  <div class="sp-enunciado">
    <strong>Problema:</strong> Tienes monedas de valores [1, 3, 4]. ¿Cuál es el mínimo número de monedas para hacer exactamente 7?
  </div>
  <div class="sp-model"><strong>Definición:</strong> dp[i] = mínimo de monedas para importe i. <strong>Recurrencia:</strong> dp[i] = min(dp[i−c]+1) para toda moneda c ≤ i. <strong>Base:</strong> dp[0]=0.</div>
  <div class="steps-trace">
    <div class="trace-step"><span class="tsn">dp[0]=0</span><span>Base.</span></div>
    <div class="trace-step"><span class="tsn">dp[1]=1</span><span>Solo moneda 1: dp[1-1]+1=dp[0]+1=1.</span></div>
    <div class="trace-step"><span class="tsn">dp[2]=2</span><span>dp[2-1]+1=2. (Dos monedas de 1)</span></div>
    <div class="trace-step"><span class="tsn">dp[3]=1</span><span>min(dp[2]+1, dp[0]+1) = min(3,1) = 1. (Una moneda de 3)</span></div>
    <div class="trace-step"><span class="tsn">dp[4]=1</span><span>min(dp[3]+1, dp[1]+1, dp[0]+1) = min(2,2,1) = 1. (Una moneda de 4)</span></div>
    <div class="trace-step"><span class="tsn">dp[5]=2</span><span>min(dp[4]+1, dp[2]+1, dp[1]+1) = min(2,3,2) = 2. (4+1)</span></div>
    <div class="trace-step"><span class="tsn">dp[6]=2</span><span>min(dp[5]+1, dp[3]+1, dp[2]+1) = min(3,2,3) = 2. (3+3)</span></div>
    <div class="trace-step"><span class="tsn">dp[7]=2</span><span>min(dp[6]+1, dp[4]+1, dp[3]+1) = min(3,2,2) = <strong>2</strong>. (4+3 o 3+4)</span></div>
  </div>
  <pre class="code">vector&lt;<span class="kw">int</span>&gt; dp(importe+1, <span class="ty">INT_MAX</span>/2); <span class="cm">// /2 para evitar overflow</span>
vector&lt;<span class="kw">int</span>&gt; which(importe+1, -1);      <span class="cm">// para reconstruir</span>
dp[0] = 0;
<span class="kw">for</span> (<span class="kw">int</span> i=1; i&lt;=importe; i++)
    <span class="kw">for</span> (<span class="kw">int</span> c : monedas)
        <span class="kw">if</span> (c&lt;=i && dp[i-c]+1 &lt; dp[i])
            { dp[i]=dp[i-c]+1; which[i]=c; }

<span class="cm">// Reconstruir: cuáles monedas se usan</span>
<span class="kw">if</span> (dp[importe]==<span class="ty">INT_MAX</span>/2) cout &lt;&lt; <span class="st">"Imposible"</span>;
<span class="kw">else</span> { <span class="kw">int</span> r=importe; <span class="kw">while</span>(r) { cout&lt;&lt;which[r]&lt;&lt;<span class="st">" "</span>; r-=which[r]; } }</pre>
</div>

<div class="hints-box">
  <div class="hints-title">💬 Guía para los problemas de esta semana</div>
  <div class="hint-row"><span class="hn">Cambio exacto</span><span class="hh">Igual al ejemplo. Pero OJO: puede pedir contar el número de formas distintas, no el mínimo. En ese caso dp[i] += dp[i-c] para cada moneda c (sin el +1).</span></div>
  <div class="hint-row"><span class="hn">Construyendo dianas</span><span class="hh">dp[puntos] = mínimo de lanzamientos para conseguir exactamente esa puntuación. Cada zona de la diana es una "moneda". Misma recurrencia que cambio de monedas.</span></div>
  <div class="hint-row"><span class="hn">Esquivando las obras en los cruces</span><span class="hh">DP en cuadrícula 2D. dp[i][j] = mínimo coste para llegar al cruce (i,j). Recurrencia: dp[i][j] = coste[i][j] + min(dp[i-1][j], dp[i][j-1]). Si hay obras, ese camino cuesta infinito.</span></div>
  <div class="hint-row"><span class="hn">La cuerda de la cometa</span><span class="hh">Posiblemente DP de intervalos o de subsecuencias. Define dp[i][j] = solución óptima para el segmento i..j. Recurrencia: prueba todos los puntos de "corte" k entre i y j.</span></div>
  <div class="hint-row"><span class="hn">¿Por dónde hay que subir?</span><span class="hh">DP en un DAG (el perfil de la montaña es un grafo). dp[nodo] = mejor camino hasta ese nodo. Calcula en orden topológico (de abajo arriba en la montaña).</span></div>
</div>`

];

// ─── Inyectar las secciones en LECCIONES ───
PRACTICA.forEach((html, i) => {
  LECCIONES[i].secciones.push({
    id: 'practica',
    titulo: '🧩 Práctica: Resolución de problemas',
    html: html
  });
});

// ─── Estilos extra para las secciones prácticas ───
(function() {
  const s = document.createElement('style');
  s.textContent = `
  .met-box{background:#f0f4ff;border:1px solid #c7d2fe;border-radius:10px;padding:14px 16px;margin:10px 0}
  .met-title{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.5px;color:#3730a3;margin-bottom:10px}
  .met-step{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px solid #dbeafe;font-size:13px;line-height:1.6}
  .met-step:last-child{border-bottom:none}
  .ms-n{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;background:#4f46e5;color:#fff;border-radius:5px;font-size:11px;font-weight:800;flex-shrink:0;margin-top:1px}
  .solved{background:#fafafa;border:1px solid #e2e8f0;border-radius:10px;padding:16px 18px;margin:12px 0}
  .solved-title{font-size:12.5px;font-weight:800;color:#1e1b4b;margin-bottom:12px;display:flex;align-items:center;gap:6px}
  .sp-enunciado{font-size:13px;line-height:1.7;color:#334155;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:11px 13px;margin-bottom:10px}
  .sp-model{font-size:13px;line-height:1.6;color:#334155;margin-bottom:10px;padding:8px 12px;background:#fffbeb;border-radius:6px;border-left:3px solid #fbbf24}
  .hints-box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;margin:12px 0}
  .hints-title{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.5px;color:#475569;margin-bottom:10px}
  .hint-row{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;line-height:1.6}
  .hint-row:last-child{border-bottom:none}
  .hn{font-weight:700;color:#1e1b4b;width:200px;flex-shrink:0;font-size:12px}
  .hh{color:#475569;flex:1}
  .hh code{background:#eef2ff;color:#4f46e5;padding:1px 5px;border-radius:4px;font-size:11.5px}
  `;
  document.head.appendChild(s);
})();
