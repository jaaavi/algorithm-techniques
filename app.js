'use strict';
// ─────────────────────────────────────────────────────────────
// CURRICULUM DATA
// ─────────────────────────────────────────────────────────────
const CURRICULUM = [
  { id:1,folder:'semana1',
    teoria:[
      {n:'Árboles AVL',f:'ÁrbolesAVL.pdf'},
      {n:'Implementación Set AVL',f:'Implementación_Set_AVL.pdf'},
      {n:'Repaso ABB y costes',f:'Repaso_ABB_y_costes.pdf'}],
    problemas:[
      {n:'¿Es un árbol AVL?',f:'prob-¿Es un árbol AVL?.pdf'},
      {n:'K-ésimo elemento en AVL',f:'prob-k-esimo elemento en AVL.pdf'}],
    flashcards:[
      {q:'¿Qué es el factor de equilibrio FE?',a:'FE(n) = h(derecho) − h(izquierdo). En AVL, FE ∈ {−1,0,+1} en cada nodo.'},
      {q:'¿Cuándo aplicar rotación LL (simple derecha)?',a:'FE(nodo)=+2 y FE(hijo_izq)≥0. El hijo izquierdo sube, el nodo baja a su derecha.'},
      {q:'¿Cuándo aplicar rotación LR (doble)?',a:'FE(nodo)=+2 y FE(hijo_izq)=−1. Primero RR al hijo izquierdo, luego LL al nodo.'},
      {q:'¿Cuál es la complejidad de AVL?',a:'O(log n) garantizado para búsqueda, inserción y eliminación. La altura máxima es 1.44·log₂(n).'},
      {q:'¿Qué hace la función reequilibrar?',a:'Actualiza la altura del nodo, calcula el FE y aplica la rotación necesaria. Solo puede haber un nodo desequilibrado por inserción.'}
    ]
  },
  { id:2,folder:'semana2',
    teoria:[
      {n:'Colas de Prioridad',f:'4 Colas_de_prioridad.pdf'},
      {n:'Montículos Binarios',f:'5 Montículos binarios.pdf'}],
    problemas:[
      {n:'Coleccionando cómics',f:'prob-Coleccionando cómics.pdf'},
      {n:"La ley D'Hondt",f:"prob-La ley D'Hondt.pdf"},
      {n:'Las partituras de la orquesta',f:'prob-Las partituras de la orquesta.pdf'},
      {n:'Lo que cuesta sumar',f:'prob-Lo que cuesta sumar.pdf'},
      {n:'Ordenando a los pacientes en urgencias',f:'prob-Ordenando a los pacientes en urgencias.pdf'},
      {n:'Reina del súper',f:'prob-Reina del súper.pdf'},
      {n:'Unidad Curiosa de Monitorización',f:'prob-Unidad Curiosa de Monitorización.pdf'}],
    flashcards:[
      {q:'Propiedad de un min-heap',a:'Cada nodo es ≤ todos sus descendientes. La raíz siempre es el mínimo.'},
      {q:'Índices del heap en array (desde 1)',a:'Padre de i = i/2. Hijo izquierdo = 2i. Hijo derecho = 2i+1.'},
      {q:'¿Qué hace swim (subir)?',a:'Tras insertar al final, intercambia el nodo con su padre mientras sea menor. Coste O(log n).'},
      {q:'¿Qué hace sink (hundir)?',a:'Tras eliminar la raíz, baja el último nodo intercambiándolo con el hijo menor. Coste O(log n).'},
      {q:'¿Cuánto cuesta construir un heap (heapify)?',a:'O(n). Aplicando sink a todos los nodos internos de derecha a izquierda.'}
    ]
  },
  { id:3,folder:'semana3',
    teoria:[
      {n:'Heapsort',f:'6 Heapsort.pdf'},
      {n:'IndexPQ',f:'7 IndexPQ.pdf'}],
    problemas:[
      {n:'12 points go to…',f:'prob-12 points go to….pdf'},
      {n:'La batalla de las audiencias',f:'prob-La batalla de las audiencias.pdf'},
      {n:'Multitarea',f:'prob-Multitarea.pdf'},
      {n:'Pájaros en vuelo',f:'prob-Pájaros en vuelo.pdf'},
      {n:'Tridente de temas candentes',f:'prob-Tridente de temas candentes.pdf'},
      {n:'Volando drones',f:'prob-Volando drones.pdf'}],
    flashcards:[
      {q:'Pasos del algoritmo Heapsort',a:'1) Construir max-heap O(n). 2) Repetir: swap(raíz, último), reducir tamaño, sink. Resultado: orden ascendente in-place.'},
      {q:'¿Qué ventaja tiene Heapsort sobre Quicksort?',a:'Garantiza O(n log n) en el peor caso. Quicksort puede degradarse a O(n²).'},
      {q:'¿Qué permite IndexPQ que PQ normal no puede?',a:'Actualizar la prioridad de un elemento ya insertado por su índice (decreaseKey/increaseKey) en O(log n).'},
      {q:'¿Para qué se usa IndexPQ en grafos?',a:'En Dijkstra y Prim, para actualizar dist[v] cuando encontramos un camino/arista mejor, sin reinsertar el nodo.'}
    ]
  },
  { id:4,folder:'semana4',
    teoria:[
      {n:'Grafos no dirigidos',f:'8 Grafos no dirigidos.pdf'},
      {n:'Recorrido en profundidad (DFS)',f:'9 Recorrido en profundidad.pdf'},
      {n:'Máxima componente conexa',f:'10 Máxima componente conexa.pdf'},
      {n:'Recorrido en anchura (BFS)',f:'11 Recorrido en anchura.pdf'}],
    problemas:[
      {n:'Árboles libres',f:'prob-Árboles libres.pdf'},
      {n:'Detección de manchas negras',f:'prob-Detección de manchas negras.pdf'},
      {n:'Grafo bipartito',f:'prob-Grafo bipartito.pdf'},
      {n:'¡Las noticias vuelan!',f:'prob-¡Las noticias vuelan!.pdf'},
      {n:'Los amigos de mis amigos son mis amigos',f:'prob-Los amigos de mis amigos son mis amigos.pdf'},
      {n:'Los números de Bacon',f:'prob-Los números de Bacon.pdf'},
      {n:'Peaje a la sombra',f:'prob-Peaje a la sombra.pdf'},
      {n:'Un nodo muy muy lejano',f:'prob-Un nodo muy muy lejano.pdf'}],
    flashcards:[
      {q:'Diferencia DFS vs BFS',a:'DFS usa pila, va en profundidad. BFS usa cola, va nivel a nivel. BFS garantiza camino más corto (no ponderado).'},
      {q:'¿Cómo encontrar todas las componentes conexas?',a:'Iterar por todos los vértices. Si no visitado, lanzar DFS/BFS. Cada llamada = 1 componente. O(V+E) total.'},
      {q:'¿Cómo verificar bipartito?',a:'BFS asignando colores alternos. Si un vecino tiene el mismo color que el nodo actual → NO bipartito.'},
      {q:'¿Qué es flood fill?',a:'DFS/BFS en una rejilla 2D para explorar una región conexa. Se usa en manchas negras, laberintos, islas, etc.'}
    ]
  },
  { id:5,folder:'semana5',
    teoria:[
      {n:'Grafos dirigidos',f:'12 Grafos dirigidos.pdf'},
      {n:'La máquina calculadora',f:'13 La máquina calculadora.pdf'},
      {n:'Ordenación topológica',f:'14 Ordenación topológica.pdf'},
      {n:'Detección de ciclos',f:'15 Detección de ciclos.pdf'}],
    problemas:[
      {n:'El Necronomicón de la informática',f:'prob-El Necronomicón de la informática.pdf'},
      {n:'Haciendo trampas en Serpientes y Escaleras',f:'prob-Haciendo trampas en Serpientes y Escaleras.pdf'},
      {n:'Juego de Transformación Modular',f:'prob-Juego de Transformación Modular.pdf'},
      {n:'La máquina calculadora',f:'prob-La máquina calculadora.pdf'},
      {n:'Ordenando tareas',f:'prob-Ordenando tareas.pdf'},
      {n:'Paella los jueves',f:'prob-Paella los jueves.pdf'},
      {n:'Sistema de inecuaciones',f:'prob-Sistema de inecuaciones.pdf'}],
    flashcards:[
      {q:'¿Qué es un DAG?',a:'Directed Acyclic Graph. Dígrafo sin ciclos. Condición necesaria para que exista orden topológico.'},
      {q:'Pasos del algoritmo de Kahn',a:'1) Calcular in-degree. 2) Cola con in-degree=0. 3) Extraer nodo, reducir in-degree vecinos. 4) Si vecino llega a 0, encolarlo. Si quedan nodos → ciclo.'},
      {q:'¿Cómo detectar ciclos con DFS de 3 colores?',a:'BLANCO=no visitado, GRIS=en recursión actual, NEGRO=terminado. Si al explorar llegamos a un nodo GRIS → ciclo.'},
      {q:'¿Qué es una back-edge?',a:'Una arista de un nodo GRIS a otro nodo GRIS (ancestro en la pila de recursión). Indica un ciclo.'}
    ]
  },
  { id:6,folder:'semana6',
    teoria:[
      {n:'Conjuntos disjuntos',f:'16 Conjuntos disjuntos.pdf'},
      {n:'Grafos valorados',f:'17 Grafos valorados.pdf'},
      {n:'Árboles de recubrimiento mínimo',f:'18 Árboles de recubrimiento mínimo.pdf'}],
    problemas:[
      {n:'Camiones de reparto',f:'prob-Camiones de reparto.pdf'},
      {n:'¿Dónde construimos los aeropuertos?',f:'prob-¿Dónde construimos los aeropuertos?.pdf'},
      {n:'La autonomía de los coches',f:'prob-La autonomía de los coches.pdf'},
      {n:'Petroleros hundidos',f:'prob-Petroleros hundidos.pdf'},
      {n:'Recorriendo el archipiélago en bicicleta',f:'prob-Recorriendo el archipiélago en bicicleta.pdf'}],
    flashcards:[
      {q:'¿Qué es un ARM?',a:'Árbol de Recubrimiento Mínimo: subgrafo conexo, acíclico, con todos los vértices y suma de pesos mínima.'},
      {q:'Pasos de Kruskal',a:'1) Ordenar aristas por peso ascendente. 2) Para cada arista, si no forma ciclo (Union-Find), añadir al ARM. Parar con V-1 aristas. O(E log E).'},
      {q:'Pasos de Prim',a:'Empezar en un nodo. Repetir: añadir la arista más barata que conecte el árbol con un nodo exterior (PQ). O(E log V).'},
      {q:'¿Qué hace path compression en Union-Find?',a:'Al hacer find(x), conecta directamente todos los nodos del camino a la raíz. Amortiza el coste a casi O(1).'}
    ]
  },
  { id:7,folder:'semana7',
    teoria:[
      {n:'Dígrafos valorados',f:'19 Digrafos valorados.pdf'},
      {n:'Caminos mínimos',f:'20 Caminos mínimos.pdf'}],
    problemas:[
      {n:'Camino al cole',f:'prob-Camino al cole.pdf'},
      {n:'¿Cuál es el mejor camino?',f:'prob-¿Cuál es el mejor camino?.pdf'},
      {n:'La conferencia de paz',f:'prob-La conferencia de paz.pdf'},
      {n:'La poción de Válgamel',f:'prob-La poción de Válgamel.pdf'},
      {n:'Navegando sin teclado',f:'prob-Navegando sin teclado.pdf'},
      {n:'RapidEats',f:'prob-RapidEats.pdf'},
      {n:'Ratones en un laberinto',f:'prob-Ratones en un laberinto.pdf'}],
    flashcards:[
      {q:'Idea central de Dijkstra',a:'Greedy: siempre extraer el nodo con menor dist[] conocida y relajar sus aristas. Garantiza distancias mínimas con pesos no negativos.'},
      {q:'¿Qué es relajar una arista (u→v, w)?',a:'Si dist[u]+w < dist[v]: actualizar dist[v]=dist[u]+w y prev[v]=u.'},
      {q:'¿Por qué Dijkstra falla con pesos negativos?',a:'Asume que al extraer el nodo mínimo su distancia es definitiva. Los pesos negativos rompen esta garantía.'},
      {q:'Complejidad de Dijkstra con PQ',a:'O((V+E)·log V). Cada nodo se extrae una vez (V log V) y cada arista puede causar un decreaseKey (E log V).'}
    ]
  },
  { id:8,folder:'semana8',
    teoria:[
      {n:'Algoritmos voraces',f:'21 Algoritmos voraces.pdf'},
      {n:'Ruta en carretera',f:'22 Ruta en carretera.pdf'},
      {n:'Mochila real',f:'23 Problema de la mochila real.pdf'}],
    problemas:[
      {n:'Agujeros en la manguera',f:'prob-Agujeros en la manguera.pdf'},
      {n:'Comienza la temporada',f:'prob-Comienza la temporada.pdf'},
      {n:'Maratón de cine de terror',f:'prob-Maratón de cine de terror.pdf'},
      {n:'¡Nos invaden!',f:'prob-¡Nos invaden!.pdf'},
      {n:'Planificación de conferencias',f:'prob-Planificación de conferencias.pdf'}],
    flashcards:[
      {q:'¿Cuándo funciona un greedy?',a:'Cuando el problema tiene: 1) propiedad de elección greedy (decisión local → óptimo global) y 2) subestructura óptima.'},
      {q:'Selección de actividades: ¿qué criterio?',a:'Ordenar por tiempo de FIN ascendente. Seleccionar la primera compatible siempre. Maximiza el número de actividades.'},
      {q:'Mochila real: ¿qué criterio?',a:'Ordenar por ratio valor/peso descendente. Tomar objetos completos; si el último no cabe entero, tomar la fracción. O(n log n).'},
      {q:'¿En qué se diferencia mochila real de mochila 0/1?',a:'Real: fraccionable → greedy funciona. 0/1: indivisible → necesita programación dinámica.'}
    ]
  },
  { id:9,folder:'semana9',
    teoria:[
      {n:'Tiempo mínimo en sistema',f:'24 Tiempo en el sistema mínimo.pdf'},
      {n:'Tareas con plazo y beneficio',f:'25 Tareas con plazo y beneficio.pdf'}],
    problemas:[
      {n:'Carreras de coches',f:'prob-Carreras de coches.pdf'},
      {n:'El alienígena infiltrado',f:'prob-El alienígena infiltrado.pdf'},
      {n:'¡En primera línea de playa!',f:'prob-¡En primera línea de playa!.pdf'},
      {n:'Necesitamos agua',f:'prob-Necesitamos agua.pdf'},
      {n:'Telesillas',f:'prob-Telesillas.pdf'}],
    flashcards:[
      {q:'Regla SPT: ¿qué hace?',a:'Shortest Processing Time First: ordenar trabajos por tiempo de proceso ascendente. Minimiza el tiempo total en el sistema.'},
      {q:'¿Cómo se demuestra SPT?',a:'Por exchange argument: si dos trabajos consecutivos están en orden incorrecto (t_i > t_j), intercambiarlos reduce la suma de tiempos. Contradicción con optimalidad.'},
      {q:'Deadline scheduling: algoritmo',a:'Ordenar por beneficio desc. Para cada tarea, insertar en la última ranura libre antes de su deadline. Si no hay ranura → descartar.'},
      {q:'¿Cómo buscar ranuras eficientemente?',a:'Con Union-Find: find(d) = última ranura libre ≤ d. Al usar ranura r, unite(r, r-1) para que el siguiente find salte a r-1.'}
    ]
  },
  { id:10,folder:'semana10',
    teoria:[
      {n:'Programación dinámica',f:'26 Programación dinámica-3.pdf'},
      {n:'Cambio de monedas',f:'27 Problema del cambio de monedas.pdf'}],
    problemas:[
      {n:'Cambio exacto',f:'prob-Cambio exacto.pdf'},
      {n:'Construyendo dianas',f:'prob-Construyendo dianas.pdf'},
      {n:'Esquivando las obras en los cruces',f:'prob-Esquivando las obras en los cruces.pdf'},
      {n:'La cuerda de la cometa',f:'prob-La cuerda de la cometa.pdf'},
      {n:'¿Por dónde hay que subir?',f:'prob-¿Por dónde hay que subir?.pdf'}],
    flashcards:[
      {q:'¿Cuándo se usa programación dinámica?',a:'Cuando hay subestructura óptima (óptimo contiene subóptimos) y solapamiento de subproblemas (mismos subproblemas se repiten).'},
      {q:'Diferencia memoización vs tabulación',a:'Memoización (top-down): recursión + caché, solo resuelve lo necesario. Tabulación (bottom-up): tabla iterativa, resuelve todo. Misma complejidad.'},
      {q:'Recurrencia del cambio de monedas',a:'dp[0]=0. dp[i] = min(dp[i−c]+1) para toda moneda c≤i. dp[i]=∞ si no alcanzable.'},
      {q:'¿Por qué el greedy falla en cambio de monedas?',a:'Con monedas arbitrarias el mejor ratio puede no dar la solución óptima. Ejemplo: {1,3,4} e importe 6: greedy=4+1+1=3, DP=3+3=2.'},
      {q:'¿Cómo reconstruir la solución DP?',a:'Guardar which[i] = moneda usada para dp[i]. Reconstruir: mientras importe>0, tomar which[importe] y restar.'}
    ]
  }
];

// Merge lesson metadata from LECCIONES (lecciones.js)
CURRICULUM.forEach((c,i) => {
  const l = LECCIONES[i];
  c.emoji   = l.emoji;
  c.color   = l.color;
  c.bg      = l.bg;
  c.titulo  = l.titulo;
  c.sub     = l.sub;
  c.secciones = l.secciones;
});

// ─────────────────────────────────────────────────────────────
// PLAN — 30 days starting April 20
// ─────────────────────────────────────────────────────────────
const START = new Date(2026, 3, 20);
const DAY_TYPE_LABEL = ['📖 Teoría', '✏️ Problemas', '🔁 Repaso'];
const DAY_TYPE_TAG   = ['t-t','t-p','t-r'];
const DAY_TYPE_NAME  = ['Teoría','Problemas','Repaso'];

function dateForDay(d) { const dt=new Date(START); dt.setDate(dt.getDate()+d); return dt; }
function todayDayIdx() {
  const now=new Date(); now.setHours(0,0,0,0);
  const s=new Date(START); s.setHours(0,0,0,0);
  return Math.floor((now-s)/86400000);
}
function dayPlan(d) {
  const si=Math.floor(d/3), t=d%3;
  return { sem:CURRICULUM[si], si, t, label:DAY_TYPE_LABEL[t], tag:DAY_TYPE_TAG[t], name:DAY_TYPE_NAME[t] };
}

// ─────────────────────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────────────────────
const SK='tais_p3', SK_SEC='tais_sec3', SK_FC='tais_fc3', SK_PO='tais_po3';
let progress={}, secDone={}, fcState={}, pomoSessions=0;

function loadState() {
  try{ progress   = JSON.parse(localStorage.getItem(SK)    ||'{}'); }catch{ progress={}; }
  try{ secDone    = JSON.parse(localStorage.getItem(SK_SEC)||'{}'); }catch{ secDone={}; }
  try{ fcState    = JSON.parse(localStorage.getItem(SK_FC) ||'{}'); }catch{ fcState={}; }
  try{ pomoSessions= parseInt(localStorage.getItem(SK_PO) ||'0');  }catch{ pomoSessions=0; }
}
function save() {
  localStorage.setItem(SK,    JSON.stringify(progress));
  localStorage.setItem(SK_SEC,JSON.stringify(secDone));
  localStorage.setItem(SK_FC, JSON.stringify(fcState));
  localStorage.setItem(SK_PO, String(pomoSessions));
}

function itemKey(id,type,i) { return `${id}-${type[0]}-${i}`; }
function isDone(id,type,i)  { return !!progress[itemKey(id,type,i)]; }
function toggleItem(id,type,i) { const k=itemKey(id,type,i); progress[k]=!progress[k]; save(); refreshGlobalProgress(); }

function getProgress() {
  let t=0,d=0;
  CURRICULUM.forEach(s=>{
    s.teoria.forEach((_,i)=>{ t++; if(isDone(s.id,'teoria',i)) d++; });
    s.problemas.forEach((_,i)=>{ t++; if(isDone(s.id,'problemas',i)) d++; });
  });
  return { t,d,pct:t?Math.round(d/t*100):0 };
}
function getSemProg(s) {
  let t=0,d=0;
  s.teoria.forEach((_,i)=>{ t++; if(isDone(s.id,'teoria',i)) d++; });
  s.problemas.forEach((_,i)=>{ t++; if(isDone(s.id,'problemas',i)) d++; });
  return { t,d,pct:t?Math.round(d/t*100):0 };
}
function getSecProg(semId) {
  const lec = CURRICULUM.find(c=>c.id===semId);
  if(!lec||!lec.secciones) return {t:0,d:0,pct:0};
  const t=lec.secciones.length;
  const d=lec.secciones.filter(s=>secDone[`${semId}-${s.id}`]).length;
  return {t,d,pct:t?Math.round(d/t*100):0};
}
function refreshGlobalProgress() {
  const {d,t,pct}=getProgress();
  const fill=document.getElementById('sb-fill');
  const pct2=document.getElementById('sb-pct');
  if(fill) fill.style.width=pct+'%';
  if(pct2) pct2.textContent=`${pct}% completado (${d}/${t})`;
}

// ─────────────────────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────────────────────
const VIEW_TITLES = { dashboard:'Dashboard', lecciones:'Lecciones', plan:'Plan de Estudio — 30 Días', flashcards:'Flashcards', stats:'Estadísticas' };
let currentView='dashboard', rendered={};

function navigate(v) {
  document.querySelectorAll('.view').forEach(e=>e.classList.remove('active'));
  document.querySelectorAll('.nb').forEach(e=>e.classList.remove('active'));
  document.getElementById('view-'+v).classList.add('active');
  const nb=document.querySelector(`[data-view="${v}"]`);
  if(nb) nb.classList.add('active');
  document.getElementById('tbar-title').textContent=VIEW_TITLES[v];
  currentView=v;
  if(!rendered[v]||v==='dashboard') { renderView(v); rendered[v]=true; }
}
function renderView(v) {
  if(v==='dashboard')  renderDashboard();
  else if(v==='lecciones')  renderLecciones();
  else if(v==='plan')       renderPlan();
  else if(v==='flashcards') renderFlashcards();
  else if(v==='stats')      renderStats();
}

// ─────────────────────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────────────────────
function renderDashboard() {
  const {d,t,pct}=getProgress();
  const ti=todayDayIdx(), dLeft=Math.max(0,30-ti-1);
  const el=document.getElementById('view-dashboard');

  // Stats row
  const stats=[
    {v:`${pct}%`,l:'Completado',s:`${d}/${t} elementos`,c:'c-p'},
    {v:Math.min(Math.max(ti+1,1),30),l:'Día del plan',s:ti>=0&&ti<30?'En curso':(ti<0?'Empieza mañana':'¡Terminado!'),c:'c-p'},
    {v:dLeft,l:'Días restantes',s:'hasta 19 de mayo',c:dLeft>10?'c-g':dLeft>3?'c-o':'c-r'},
    {v:pomoSessions,l:'Pomodoros',s:'sesiones completadas',c:'c-o'}
  ].map(s=>`<div class="sc"><div class="sv ${s.c}">${s.v}</div><div class="sl">${s.l}</div><div class="ss ${s.c}">${s.s}</div></div>`).join('');

  // Today card
  let todayHTML='';
  if(ti<0) {
    todayHTML=`<div class="today"><div class="card-title">Tarea de hoy</div><div class="today-tag">Semana 1</div><h2>El plan empieza el 20 de abril</h2><p class="desc">¡Prepárate para empezar con los Árboles AVL!</p></div>`;
  } else if(ti>=30) {
    todayHTML=`<div class="today"><div class="card-title">¡Plan completado! 🎉</div><h2>Has terminado el mes de estudio</h2><p class="desc">Repasa las estadísticas y refuerza los temas más débiles.</p></div>`;
  } else {
    const p=dayPlan(ti);
    const items=p.t===0?p.sem.teoria:p.t===1?p.sem.problemas:[...p.sem.teoria,...p.sem.problemas];
    const tipo=p.t===2?null:(p.t===0?'teoria':'problemas');
    const date=dateForDay(ti);
    const ds=date.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});
    const rows=items.slice(0,5).map((item,i)=>{
      const ft = p.t===2?(i<p.sem.teoria.length?'teoria':'problemas'):tipo;
      const fi = (p.t===2&&i>=p.sem.teoria.length)?i-p.sem.teoria.length:i;
      const done=isDone(p.sem.id,ft,fi);
      const url=encodeURI(`./semana${p.sem.id}/${item.f}`);
      return `<div class="ti ${done?'done':''}" onclick="toggleItem(${p.sem.id},'${ft}',${fi});renderDashboard()">
        <span>${done?'✅':'⬜'}</span><span class="ti-n">${item.n}</span>
        <a class="ti-open" href="${url}" target="_blank" onclick="event.stopPropagation()">PDF</a>
      </div>`;
    }).join('');
    todayHTML=`<div class="today"><div class="card-title">Tarea de hoy — ${ds}</div>
      <div class="today-tag">Semana ${p.sem.id} · ${p.name}</div>
      <h2>${p.sem.titulo}</h2><p class="desc">${p.sem.sub}</p>
      <div class="ti-list">${rows}</div>
    </div>`;
  }

  // Bars
  const COLORS=['#6366f1','#8b5cf6','#a855f7','#ec4899','#f43f5e','#f97316','#eab308','#22c55e','#06b6d4','#14b8a6'];
  const bars=CURRICULUM.map((s,i)=>{
    const p=getSemProg(s);
    return `<div class="br"><div class="l">S${s.id}</div>
      <div class="t"><div class="f" style="width:${p.pct}%;background:${COLORS[i]}"></div></div>
      <div class="p" style="color:${COLORS[i]}">${p.pct}%</div></div>`;
  }).join('');

  el.innerHTML=`<div class="srow">${stats}</div>
    <div class="dg">
      <div>${todayHTML}</div>
      <div class="card"><div class="card-title">Progreso por semana</div><div class="sb-bars">${bars}</div></div>
    </div>`;
  refreshGlobalProgress();
}

// ─────────────────────────────────────────────────────────────
// LECCIONES
// ─────────────────────────────────────────────────────────────
let activeLeccion=0;

function renderLecciones() {
  rendered.lecciones=true;
  const el=document.getElementById('view-lecciones');
  const sideItems=CURRICULUM.map((s,i)=>{
    const sp=getSecProg(s.id);
    const active=i===activeLeccion;
    return `<button class="lec-btn ${active?'active':''}" onclick="selectLeccion(${i})">
      <span class="em">${s.emoji}</span>
      <div class="info"><b>S${s.id}: ${s.titulo}</b><small>${s.sub}</small></div>
      <span class="pct-badge">${sp.pct}%</span>
    </button>`;
  }).join('');

  el.innerHTML=`<div class="lec-layout">
    <div class="lec-sidebar"><div class="card" style="padding:10px"><div class="card-title" style="margin-bottom:8px">Semanas</div><div class="lec-list">${sideItems}</div></div></div>
    <div id="lec-content">${buildLessonHTML(activeLeccion)}</div>
  </div>`;
}

function selectLeccion(idx) {
  activeLeccion=idx;
  document.querySelectorAll('.lec-btn').forEach((b,i)=>b.classList.toggle('active',i===idx));
  document.getElementById('lec-content').innerHTML=buildLessonHTML(idx);
}

function buildLessonHTML(idx) {
  const s=CURRICULUM[idx];
  const sp=getSecProg(s.id);
  const dStart=(s.id-1)*3, dEnd=dStart+2;
  const d0=dateForDay(dStart), d1=dateForDay(dEnd);
  const planStr=`${d0.toLocaleDateString('es-ES',{day:'numeric',month:'short'})} – ${d1.toLocaleDateString('es-ES',{day:'numeric',month:'short'})}`;

  // Build section list
  const secs=s.secciones.map((sec,si)=>{
    const done=!!secDone[`${s.id}-${sec.id}`];
    return `<div class="ls" id="lsec-${s.id}-${sec.id}">
      <h2><span class="sec-num">${si+1}</span>${sec.titulo}</h2>
      ${sec.html}
      <div class="sec-check">
        <input type="checkbox" ${done?'checked':''} onchange="toggleSec(${s.id},'${sec.id}',this)">
        <label style="cursor:pointer">${done?'✓ Entendido':'Marcar como entendido'}</label>
      </div>
    </div>`;
  }).join('');

  // PDF resources
  const pdfRows=[...s.teoria.map(f=>`<a href="${encodeURI('./'+s.folder+'/'+f.f)}" target="_blank" class="pdf-link">📄 ${f.n}</a>`),
                 ...s.problemas.map(f=>`<a href="${encodeURI('./'+s.folder+'/'+f.f)}" target="_blank" class="pdf-link">🧩 ${f.n}</a>`)].join('');

  return `<div class="lec">
    <div class="lec-hd" style="background:${s.bg}">
      <div class="week-tag">📅 Días ${dStart+1}–${dEnd+1} · ${planStr}</div>
      <h1>${s.emoji} Semana ${s.id}: ${s.titulo}</h1>
      <p>${s.sub}</p>
    </div>
    <div class="lec-progress">
      <div class="lbl"><span>Progreso de la lección</span><span>${sp.d}/${sp.t} secciones</span></div>
      <div class="track"><div class="fill" id="lec-prog-fill-${s.id}" style="width:${sp.pct}%;background:${s.color}"></div></div>
    </div>
    ${secs}
    <div class="card" style="margin-top:6px">
      <div class="card-title">PDFs de referencia</div>
      <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:4px">${pdfRows}</div>
      <div style="margin-top:14px;display:flex;gap:8px">
        <button class="btn btn-p" onclick="goFlashcards(${idx})" style="font-size:12px">🃏 Flashcards de esta semana</button>
      </div>
    </div>
  </div>`;
}

function toggleSec(semId, secId, cb) {
  secDone[`${semId}-${secId}`]=cb.checked;
  save();
  const lbl=cb.nextElementSibling;
  if(lbl) lbl.textContent=cb.checked?'✓ Entendido':'Marcar como entendido';
  // update progress bar
  const sp=getSecProg(semId);
  const fill=document.getElementById(`lec-prog-fill-${semId}`);
  if(fill) fill.style.width=sp.pct+'%';
  // update sidebar badge
  document.querySelectorAll('.lec-btn').forEach((b,i)=>{
    if(CURRICULUM[i].id===semId) {
      const badge=b.querySelector('.pct-badge');
      if(badge) badge.textContent=sp.pct+'%';
    }
  });
}

function goFlashcards(idx) {
  fcSemanaIdx=idx;
  fcCardIdx=0; fcFlipped=false;
  rendered.flashcards=false;
  navigate('flashcards');
}

// ─────────────────────────────────────────────────────────────
// PLAN / CALENDAR
// ─────────────────────────────────────────────────────────────
function renderPlan() {
  const ti=todayDayIdx();
  const DAYS=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  let html=DAYS.map(d=>`<div class="ch">${d}</div>`).join('');

  // April 20, 2026 is a Monday (offset=0)
  const offset=(START.getDay()===0?6:START.getDay()-1);
  for(let i=0;i<offset;i++) html+=`<div class="cd empty"></div>`;

  for(let d=0;d<30;d++) {
    const p=dayPlan(d);
    const date=dateForDay(d);
    const dd=date.toLocaleDateString('es-ES',{day:'numeric',month:'short'});
    const isToday=d===ti, isPast=d<ti, isFuture=d>ti;
    const items=p.t===0?p.sem.teoria:p.t===1?p.sem.problemas:[...p.sem.teoria,...p.sem.problemas];
    const allDone=items.every((_,i)=>isDone(p.sem.id,p.t===0?'teoria':p.t===1?'problemas':(i<p.sem.teoria.length?'teoria':'problemas'),(p.t===2&&i>=p.sem.teoria.length)?i-p.sem.teoria.length:i));
    let cls='cd';
    if(isToday) cls+=' today'; else if(isPast&&allDone) cls+=' done-d'; else if(isFuture) cls+=' future-d';
    html+=`<div class="${cls}" onclick="openDayModal(${d})">
      <div class="dn">${d+1}</div><div class="dd">${dd}</div>
      <span class="cal-tag ${p.tag}">${p.name}</span>
      <div class="dt">S${p.sem.id}: ${p.sem.titulo.length>18?p.sem.titulo.substring(0,18)+'…':p.sem.titulo}</div>
      ${allDone?'<span class="dtick">✓</span>':''}
    </div>`;
  }

  document.getElementById('view-plan').innerHTML=`
    <h2 class="sec-title">Plan de Estudio — 30 Días</h2>
    <p class="sec-sub">20 de abril → 19 de mayo 2026 · Teoría → Problemas → Repaso por cada semana del temario</p>
    <div class="card"><div class="cal-wrap"><div class="cal">${html}</div></div></div>`;
}

function openDayModal(d) {
  const p=dayPlan(d);
  const date=dateForDay(d);
  const ds=date.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  document.getElementById('dm-title').innerHTML=`
    <div style="font-size:11.5px;color:#64748b;margin-bottom:3px">${ds} — Día ${d+1}/30</div>
    <div style="font-size:17px;font-weight:800">${p.label} · <span style="color:${p.sem.color}">${p.sem.titulo}</span></div>`;

  const items=p.t===0?p.sem.teoria:p.t===1?p.sem.problemas:[...p.sem.teoria,...p.sem.problemas];
  const ti=todayDayIdx();
  let html='';
  if(p.t===2) html+='<p style="font-size:12.5px;color:#64748b;margin-bottom:10px">Repasa todo el material de esta semana y haz las flashcards.</p>';

  items.forEach((item,i)=>{
    const ft=p.t===2?(i<p.sem.teoria.length?'teoria':'problemas'):(p.t===0?'teoria':'problemas');
    const fi=(p.t===2&&i>=p.sem.teoria.length)?i-p.sem.teoria.length:i;
    const done=isDone(p.sem.id,ft,fi);
    const url=encodeURI(`./semana${p.sem.id}/${item.f}`);
    html+=`<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #f1f5f9">
      <span style="font-size:15px;cursor:${d<=ti?'pointer':'default'};color:${done?'#16a34a':'#94a3b8'}"
        onclick="${d<=ti?`toggleItem(${p.sem.id},'${ft}',${fi});openDayModal(${d})`:''}">${done?'☑':'☐'}</span>
      <span style="font-size:13px;flex:1;${done?'text-decoration:line-through;color:#94a3b8':''}">${item.n}</span>
      <a href="${url}" target="_blank" style="font-size:11px;color:#4f46e5;background:#eef2ff;padding:3px 8px;border-radius:5px;text-decoration:none">Abrir</a>
    </div>`;
  });

  if(p.t===2) html+=`<div style="margin-top:12px;padding:10px 12px;background:#f0f4ff;border-radius:8px;font-size:12.5px">
    💡 <a href="#" onclick="selectLeccion(${p.sem.id-1});navigate('lecciones');closeDayOv();return false" style="color:#4f46e5;font-weight:600">Ver lección completa de S${p.sem.id}</a> &nbsp;·&nbsp;
    <a href="#" onclick="goFlashcards(${p.sem.id-1});closeDayOv();return false" style="color:#4f46e5;font-weight:600">Flashcards de S${p.sem.id}</a>
  </div>`;

  document.getElementById('dm-body').innerHTML=html;
  document.getElementById('day-ov').classList.add('open');
}
function closeDayOv(e) {
  if(e&&e.target!==document.getElementById('day-ov')) return;
  document.getElementById('day-ov').classList.remove('open');
}

// ─────────────────────────────────────────────────────────────
// FLASHCARDS
// ─────────────────────────────────────────────────────────────
let fcSemanaIdx=0, fcCardIdx=0, fcFlipped=false;

function renderFlashcards() {
  rendered.flashcards=true;
  const sel=CURRICULUM.map((s,i)=>`<button class="fc-sb ${i===fcSemanaIdx?'active':''}" onclick="selectFCSemana(${i})">${s.emoji} S${s.id}</button>`).join('');
  document.getElementById('view-flashcards').innerHTML=`
    <h2 class="sec-title">Flashcards</h2>
    <p class="sec-sub">Haz clic en la tarjeta para ver la respuesta. Navega con los botones y marca si lo sabías.</p>
    <div class="fc-sel">${sel}</div>
    <div class="fc-area" id="fc-area"></div>`;
  renderFCCard();
}

function selectFCSemana(idx) {
  fcSemanaIdx=idx; fcCardIdx=0; fcFlipped=false;
  document.querySelectorAll('.fc-sb').forEach((b,i)=>b.classList.toggle('active',i===idx));
  renderFCCard();
}

function renderFCCard() {
  const s=CURRICULUM[fcSemanaIdx];
  const cards=s.flashcards;
  const card=cards[fcCardIdx];
  const known=cards.filter((_,i)=>fcState[`${s.id}-${i}`]).length;
  document.getElementById('fc-area').innerHTML=`
    <div class="fc-cnt">Tarjeta ${fcCardIdx+1} / ${cards.length} · ${s.titulo}</div>
    <div class="fc ${fcFlipped?'flipped':''}" id="fc-card" onclick="flipCard()">
      <div class="fc-in">
        <div class="fc-face fc-front"><div class="fct">Pregunta</div><div class="fcq">${card.q}</div><div class="fch">Toca para ver la respuesta</div></div>
        <div class="fc-face fc-back"><div class="fct">Respuesta</div><div class="fca">${card.a}</div></div>
      </div>
    </div>
    <div class="fc-btns">
      <button class="fcb" onclick="fcNav(-1)">← Anterior</button>
      <button class="fcb bad" onclick="markCard(false)">✗ No lo sabía</button>
      <button class="fcb good" onclick="markCard(true)">✓ Lo sabía</button>
      <button class="fcb next" onclick="fcNav(1)">Siguiente →</button>
    </div>
    <div class="fc-kbar">
      <div class="kl"><span>Dominio de S${s.id}</span><span>${known}/${cards.length}</span></div>
      <div class="kt"><div class="kf" style="width:${cards.length?Math.round(known/cards.length*100):0}%"></div></div>
    </div>`;
}
function flipCard() { fcFlipped=!fcFlipped; const c=document.getElementById('fc-card'); if(c) c.classList.toggle('flipped',fcFlipped); }
function fcNav(dir) { fcCardIdx=(fcCardIdx+dir+CURRICULUM[fcSemanaIdx].flashcards.length)%CURRICULUM[fcSemanaIdx].flashcards.length; fcFlipped=false; renderFCCard(); }
function markCard(known) { fcState[`${CURRICULUM[fcSemanaIdx].id}-${fcCardIdx}`]=known; save(); fcNav(1); }

// ─────────────────────────────────────────────────────────────
// STATS
// ─────────────────────────────────────────────────────────────
function renderStats() {
  const {d,t,pct}=getProgress();
  const ti=todayDayIdx();
  const r=52, circ=2*Math.PI*r, off=circ-(pct/100)*circ;
  const ring=`<svg width="120" height="120" viewBox="0 0 120 120">
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="11"/>
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="#4f46e5" stroke-width="11"
      stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
      stroke-linecap="round" transform="rotate(-90 60 60)" style="transition:stroke-dashoffset .8s"/>
    <text x="60" y="65" text-anchor="middle" font-size="20" font-weight="900" fill="#4f46e5">${pct}%</text>
  </svg>`;

  const COLORS=['#6366f1','#8b5cf6','#a855f7','#ec4899','#f43f5e','#f97316','#eab308','#22c55e','#06b6d4','#14b8a6'];
  const rows=CURRICULUM.map((s,i)=>{
    const p=getSemProg(s),sp=getSecProg(s.id);
    const pd=(s.id-1)*3;
    let badge='';
    if(p.pct===100) badge=`<span class="badge bg">Completada</span>`;
    else if(ti>=pd) badge=`<span class="badge bb">En progreso</span>`;
    else badge=`<span class="badge bgr">Pendiente</span>`;
    return `<tr>
      <td>${s.emoji} <strong>S${s.id}</strong></td>
      <td style="font-size:12px">${s.titulo}</td>
      <td><div style="display:flex;align-items:center;gap:7px">
        <div style="flex:1;height:6px;background:#f1f5f9;border-radius:3px;overflow:hidden;min-width:55px">
          <div style="height:100%;width:${p.pct}%;background:${COLORS[i]};border-radius:3px;transition:width .5s"></div>
        </div><span style="font-size:11.5px;font-weight:700;color:${COLORS[i]}">${p.pct}%</span>
      </div></td>
      <td style="text-align:center;font-size:12px">${p.d}/${p.t}</td>
      <td style="text-align:center;font-size:12px">${sp.d}/${sp.t}</td>
      <td>${badge}</td>
    </tr>`;
  }).join('');

  const totalFCknown=Object.values(fcState).filter(Boolean).length;
  const totalFC=CURRICULUM.reduce((s,c)=>s+c.flashcards.length,0);
  const totalSecs=CURRICULUM.reduce((s,c)=>s+c.secciones.length,0);
  const doneSecs=Object.values(secDone).filter(Boolean).length;

  document.getElementById('view-stats').innerHTML=`
    <h2 class="sec-title">Estadísticas</h2>
    <p class="sec-sub">Visión detallada de tu progreso a lo largo del mes.</p>
    <div class="stats-g">
      <div class="card"><div class="card-title">Progreso de PDFs</div>
        <div class="ring-row">${ring}<div class="ri">
          <div class="bn">${d}</div><div class="bs">de ${t} archivos completados</div>
          <div class="bd">📅 Día ${Math.min(Math.max(ti+1,1),30)} / 30<br>⏳ ${Math.max(0,30-ti-1)} días restantes<br>🍅 ${pomoSessions} sesiones Pomodoro</div>
        </div></div>
      </div>
      <div class="card"><div class="card-title">Progreso de lecciones y flashcards</div>
        <div style="display:flex;flex-direction:column;gap:14px;margin-top:6px">
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;color:#64748b;margin-bottom:4px"><span>Secciones de lección entendidas</span><span>${doneSecs}/${totalSecs}</span></div>
            <div style="height:8px;background:#f1f5f9;border-radius:4px;overflow:hidden"><div style="height:100%;width:${totalSecs?Math.round(doneSecs/totalSecs*100):0}%;background:#4f46e5;border-radius:4px;transition:width .5s"></div></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;color:#64748b;margin-bottom:4px"><span>Flashcards dominadas</span><span>${totalFCknown}/${totalFC}</span></div>
            <div style="height:8px;background:#f1f5f9;border-radius:4px;overflow:hidden"><div style="height:100%;width:${totalFC?Math.round(totalFCknown/totalFC*100):0}%;background:#22c55e;border-radius:4px;transition:width .5s"></div></div>
          </div>
          <div style="font-size:12px;color:#334155;line-height:1.9;padding-top:4px">
            📚 10 semanas · ${totalSecs} secciones de lección<br>
            🃏 ${totalFC} flashcards en total<br>
            🗓️ 20 abr – 19 may 2026
          </div>
        </div>
      </div>
    </div>
    <div class="card" style="margin-top:18px">
      <div class="card-title">Desglose por semana</div>
      <table class="st-table"><thead><tr>
        <th>#</th><th>Semana</th><th style="min-width:140px">PDFs</th><th>Items</th><th>Secciones</th><th>Estado</th>
      </tr></thead><tbody>${rows}</tbody></table>
    </div>`;
}

// ─────────────────────────────────────────────────────────────
// POMODORO
// ─────────────────────────────────────────────────────────────
const PO_MODES={ work:{s:25*60,l:'Tiempo de Estudio',d:'Concéntrate 25 minutos'}, short:{s:5*60,l:'Descanso Corto',d:'Descansa 5 minutos'}, long:{s:15*60,l:'Descanso Largo',d:'Descansa 15 minutos'} };
let poMode='work', poRem=PO_MODES.work.s, poRunning=false, poInterval=null;

function setPoMode(m,btn) {
  resetPo(); poMode=m; poRem=PO_MODES[m].s;
  document.querySelectorAll('.po-tab').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  document.getElementById('po-mode').textContent=PO_MODES[m].l;
  document.getElementById('po-desc').textContent=PO_MODES[m].d;
  updatePoDisplay();
}
function updatePoDisplay() {
  const mm=Math.floor(poRem/60).toString().padStart(2,'0');
  const ss=(poRem%60).toString().padStart(2,'0');
  const txt=`${mm}:${ss}`;
  document.getElementById('po-time').textContent=txt;
  document.getElementById('mini-t').textContent=txt;
}
function togglePo() {
  if(poRunning) {
    clearInterval(poInterval); poRunning=false;
    document.getElementById('po-start').textContent='▶ Continuar';
  } else {
    poRunning=true;
    document.getElementById('po-start').textContent='⏸ Pausar';
    poInterval=setInterval(()=>{
      poRem--;
      updatePoDisplay();
      if(poRem<=0) {
        clearInterval(poInterval); poRunning=false;
        if(poMode==='work') { pomoSessions++; save(); document.getElementById('po-sess').textContent=`Sesiones hoy: ${pomoSessions}`; }
        document.getElementById('po-start').textContent='▶ Iniciar';
        alert(poMode==='work'?'🍅 ¡Sesión completada! Tómate un descanso.':'💪 ¡Descanso terminado! A estudiar.');
        resetPo();
      }
    },1000);
  }
}
function resetPo() { clearInterval(poInterval); poRunning=false; poRem=PO_MODES[poMode].s; document.getElementById('po-start').textContent='▶ Iniciar'; updatePoDisplay(); }
function openPo() { document.getElementById('po-ov').classList.add('open'); document.getElementById('po-sess').textContent=`Sesiones hoy: ${pomoSessions}`; }
function closePo() { document.getElementById('po-ov').classList.remove('open'); }

// ─────────────────────────────────────────────────────────────
// CSS extra for PDF links and lesson view
// ─────────────────────────────────────────────────────────────
(function injectStyles() {
  const s=document.createElement('style');
  s.textContent=`
  .pdf-link{font-size:12px;color:#334155;background:#f8fafc;border:1px solid #e2e8f0;padding:5px 10px;border-radius:7px;text-decoration:none;transition:all .15s;white-space:nowrap}
  .pdf-link:hover{background:#eef2ff;color:#4f46e5;border-color:#c7d2fe}
  .example-trace{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px 14px;margin:10px 0}
  `;
  document.head.appendChild(s);
})();

// ─────────────────────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadState();

  // Date badge
  document.getElementById('dbadge').textContent = new Date().toLocaleDateString('es-ES',
    {weekday:'short',day:'numeric',month:'short',year:'numeric'});

  // Nav
  document.querySelectorAll('.nb').forEach(b => b.addEventListener('click', () => navigate(b.dataset.view)));

  // Pomodoro close on bg click
  document.getElementById('po-ov').addEventListener('click', e => { if(e.target===document.getElementById('po-ov')) closePo(); });

  // Render initial view
  renderDashboard();
  refreshGlobalProgress();
  updatePoDisplay();
});
