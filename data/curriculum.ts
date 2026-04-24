import type { Semana } from '@/types';
import { LECCIONES } from './lecciones';

const CURRICULUM_BASE = [
  {
    id: 1, folder: 'semana1',
    teoria: [
      { n: 'Árboles AVL', f: 'ÁrbolesAVL.pdf' },
      { n: 'Implementación Set AVL', f: 'Implementación_Set_AVL.pdf' },
      { n: 'Repaso ABB y costes', f: 'Repaso_ABB_y_costes.pdf' },
    ],
    problemas: [
      { n: '¿Es un árbol AVL?', f: 'prob-¿Es un árbol AVL?.pdf' },
      { n: 'K-ésimo elemento en AVL', f: 'prob-k-esimo elemento en AVL.pdf' },
    ],
    flashcards: [
      { q: '¿Qué es el factor de equilibrio FE?', a: 'FE(n) = h(derecho) − h(izquierdo). En AVL, FE ∈ {−1,0,+1} en cada nodo.' },
      { q: '¿Cuándo aplicar rotación LL (simple derecha)?', a: 'FE(nodo)=+2 y FE(hijo_izq)≥0. El hijo izquierdo sube, el nodo baja a su derecha.' },
      { q: '¿Cuándo aplicar rotación LR (doble)?', a: 'FE(nodo)=+2 y FE(hijo_izq)=−1. Primero RR al hijo izquierdo, luego LL al nodo.' },
      { q: '¿Cuál es la complejidad de AVL?', a: 'O(log n) garantizado para búsqueda, inserción y eliminación. La altura máxima es 1.44·log₂(n).' },
      { q: '¿Qué hace la función reequilibrar?', a: 'Actualiza la altura del nodo, calcula el FE y aplica la rotación necesaria. Solo puede haber un nodo desequilibrado por inserción.' },
    ],
  },
  {
    id: 2, folder: 'semana2',
    teoria: [
      { n: 'Colas de Prioridad', f: '4 Colas_de_prioridad.pdf' },
      { n: 'Montículos Binarios', f: '5 Montículos binarios.pdf' },
    ],
    problemas: [
      { n: 'Coleccionando cómics', f: 'prob-Coleccionando cómics.pdf' },
      { n: "La ley D'Hondt", f: "prob-La ley D'Hondt.pdf" },
      { n: 'Las partituras de la orquesta', f: 'prob-Las partituras de la orquesta.pdf' },
      { n: 'Lo que cuesta sumar', f: 'prob-Lo que cuesta sumar.pdf' },
      { n: 'Ordenando a los pacientes en urgencias', f: 'prob-Ordenando a los pacientes en urgencias.pdf' },
      { n: 'Reina del súper', f: 'prob-Reina del súper.pdf' },
      { n: 'Unidad Curiosa de Monitorización', f: 'prob-Unidad Curiosa de Monitorización.pdf' },
    ],
    flashcards: [
      { q: 'Propiedad de un min-heap', a: 'Cada nodo es ≤ todos sus descendientes. La raíz siempre es el mínimo.' },
      { q: 'Índices del heap en array (desde 1)', a: 'Padre de i = i/2. Hijo izquierdo = 2i. Hijo derecho = 2i+1.' },
      { q: '¿Qué hace swim (subir)?', a: 'Tras insertar al final, intercambia el nodo con su padre mientras sea menor. Coste O(log n).' },
      { q: '¿Qué hace sink (hundir)?', a: 'Tras eliminar la raíz, baja el último nodo intercambiándolo con el hijo menor. Coste O(log n).' },
      { q: '¿Cuánto cuesta construir un heap (heapify)?', a: 'O(n). Aplicando sink a todos los nodos internos de derecha a izquierda.' },
    ],
  },
  {
    id: 3, folder: 'semana3',
    teoria: [
      { n: 'Heapsort', f: '6 Heapsort.pdf' },
      { n: 'IndexPQ', f: '7 IndexPQ.pdf' },
    ],
    problemas: [
      { n: '12 points go to…', f: 'prob-12 points go to….pdf' },
      { n: 'La batalla de las audiencias', f: 'prob-La batalla de las audiencias.pdf' },
      { n: 'Multitarea', f: 'prob-Multitarea.pdf' },
      { n: 'Pájaros en vuelo', f: 'prob-Pájaros en vuelo.pdf' },
      { n: 'Tridente de temas candentes', f: 'prob-Tridente de temas candentes.pdf' },
      { n: 'Volando drones', f: 'prob-Volando drones.pdf' },
    ],
    flashcards: [
      { q: 'Pasos del algoritmo Heapsort', a: '1) Construir max-heap O(n). 2) Repetir: swap(raíz, último), reducir tamaño, sink. Resultado: orden ascendente in-place.' },
      { q: '¿Qué ventaja tiene Heapsort sobre Quicksort?', a: 'Garantiza O(n log n) en el peor caso. Quicksort puede degradarse a O(n²).' },
      { q: '¿Qué permite IndexPQ que PQ normal no puede?', a: 'Actualizar la prioridad de un elemento ya insertado por su índice (decreaseKey/increaseKey) en O(log n).' },
      { q: '¿Para qué se usa IndexPQ en grafos?', a: 'En Dijkstra y Prim, para actualizar dist[v] cuando encontramos un camino/arista mejor, sin reinsertar el nodo.' },
    ],
  },
  {
    id: 4, folder: 'semana4',
    teoria: [
      { n: 'Grafos no dirigidos', f: '8 Grafos no dirigidos.pdf' },
      { n: 'Recorrido en profundidad (DFS)', f: '9 Recorrido en profundidad.pdf' },
      { n: 'Máxima componente conexa', f: '10 Máxima componente conexa.pdf' },
      { n: 'Recorrido en anchura (BFS)', f: '11 Recorrido en anchura.pdf' },
    ],
    problemas: [
      { n: 'Árboles libres', f: 'prob-Árboles libres.pdf' },
      { n: 'Detección de manchas negras', f: 'prob-Detección de manchas negras.pdf' },
      { n: 'Grafo bipartito', f: 'prob-Grafo bipartito.pdf' },
      { n: '¡Las noticias vuelan!', f: 'prob-¡Las noticias vuelan!.pdf' },
      { n: 'Los amigos de mis amigos son mis amigos', f: 'prob-Los amigos de mis amigos son mis amigos.pdf' },
      { n: 'Los números de Bacon', f: 'prob-Los números de Bacon.pdf' },
      { n: 'Peaje a la sombra', f: 'prob-Peaje a la sombra.pdf' },
      { n: 'Un nodo muy muy lejano', f: 'prob-Un nodo muy muy lejano.pdf' },
    ],
    flashcards: [
      { q: 'Diferencia DFS vs BFS', a: 'DFS usa pila, va en profundidad. BFS usa cola, va nivel a nivel. BFS garantiza camino más corto (no ponderado).' },
      { q: '¿Cómo encontrar todas las componentes conexas?', a: 'Iterar por todos los vértices. Si no visitado, lanzar DFS/BFS. Cada llamada = 1 componente. O(V+E) total.' },
      { q: '¿Cómo verificar bipartito?', a: 'BFS asignando colores alternos. Si un vecino tiene el mismo color que el nodo actual → NO bipartito.' },
      { q: '¿Qué es flood fill?', a: 'DFS/BFS en una rejilla 2D para explorar una región conexa. Se usa en manchas negras, laberintos, islas, etc.' },
    ],
  },
  {
    id: 5, folder: 'semana5',
    teoria: [
      { n: 'Grafos dirigidos', f: '12 Grafos dirigidos.pdf' },
      { n: 'La máquina calculadora', f: '13 La máquina calculadora.pdf' },
      { n: 'Ordenación topológica', f: '14 Ordenación topológica.pdf' },
      { n: 'Detección de ciclos', f: '15 Detección de ciclos.pdf' },
    ],
    problemas: [
      { n: 'El Necronomicón de la informática', f: 'prob-El Necronomicón de la informática.pdf' },
      { n: 'Haciendo trampas en Serpientes y Escaleras', f: 'prob-Haciendo trampas en Serpientes y Escaleras.pdf' },
      { n: 'Juego de Transformación Modular', f: 'prob-Juego de Transformación Modular.pdf' },
      { n: 'La máquina calculadora', f: 'prob-La máquina calculadora.pdf' },
      { n: 'Ordenando tareas', f: 'prob-Ordenando tareas.pdf' },
      { n: 'Paella los jueves', f: 'prob-Paella los jueves.pdf' },
      { n: 'Sistema de inecuaciones', f: 'prob-Sistema de inecuaciones.pdf' },
    ],
    flashcards: [
      { q: '¿Qué es un DAG?', a: 'Directed Acyclic Graph. Dígrafo sin ciclos. Condición necesaria para que exista orden topológico.' },
      { q: 'Pasos del algoritmo de Kahn', a: '1) Calcular in-degree. 2) Cola con in-degree=0. 3) Extraer nodo, reducir in-degree vecinos. 4) Si vecino llega a 0, encolarlo. Si quedan nodos → ciclo.' },
      { q: '¿Cómo detectar ciclos con DFS de 3 colores?', a: 'BLANCO=no visitado, GRIS=en recursión actual, NEGRO=terminado. Si al explorar llegamos a un nodo GRIS → ciclo.' },
      { q: '¿Qué es una back-edge?', a: 'Una arista de un nodo GRIS a otro nodo GRIS (ancestro en la pila de recursión). Indica un ciclo.' },
    ],
  },
  {
    id: 6, folder: 'semana6',
    teoria: [
      { n: 'Conjuntos disjuntos', f: '16 Conjuntos disjuntos.pdf' },
      { n: 'Grafos valorados', f: '17 Grafos valorados.pdf' },
      { n: 'Árboles de recubrimiento mínimo', f: '18 Árboles de recubrimiento mínimo.pdf' },
    ],
    problemas: [
      { n: 'Camiones de reparto', f: 'prob-Camiones de reparto.pdf' },
      { n: '¿Dónde construimos los aeropuertos?', f: 'prob-¿Dónde construimos los aeropuertos?.pdf' },
      { n: 'La autonomía de los coches', f: 'prob-La autonomía de los coches.pdf' },
      { n: 'Petroleros hundidos', f: 'prob-Petroleros hundidos.pdf' },
      { n: 'Recorriendo el archipiélago en bicicleta', f: 'prob-Recorriendo el archipiélago en bicicleta.pdf' },
    ],
    flashcards: [
      { q: '¿Qué es un ARM?', a: 'Árbol de Recubrimiento Mínimo: subgrafo conexo, acíclico, con todos los vértices y suma de pesos mínima.' },
      { q: 'Pasos de Kruskal', a: '1) Ordenar aristas por peso ascendente. 2) Para cada arista, si no forma ciclo (Union-Find), añadir al ARM. Parar con V-1 aristas. O(E log E).' },
      { q: 'Pasos de Prim', a: 'Empezar en un nodo. Repetir: añadir la arista más barata que conecte el árbol con un nodo exterior (PQ). O(E log V).' },
      { q: '¿Qué hace path compression en Union-Find?', a: 'Al hacer find(x), conecta directamente todos los nodos del camino a la raíz. Amortiza el coste a casi O(1).' },
    ],
  },
  {
    id: 7, folder: 'semana7',
    teoria: [
      { n: 'Dígrafos valorados', f: '19 Digrafos valorados.pdf' },
      { n: 'Caminos mínimos', f: '20 Caminos mínimos.pdf' },
    ],
    problemas: [
      { n: 'Camino al cole', f: 'prob-Camino al cole.pdf' },
      { n: '¿Cuál es el mejor camino?', f: 'prob-¿Cuál es el mejor camino?.pdf' },
      { n: 'La conferencia de paz', f: 'prob-La conferencia de paz.pdf' },
      { n: 'La poción de Válgamel', f: 'prob-La poción de Válgamel.pdf' },
      { n: 'Navegando sin teclado', f: 'prob-Navegando sin teclado.pdf' },
      { n: 'RapidEats', f: 'prob-RapidEats.pdf' },
      { n: 'Ratones en un laberinto', f: 'prob-Ratones en un laberinto.pdf' },
    ],
    flashcards: [
      { q: 'Idea central de Dijkstra', a: 'Greedy: siempre extraer el nodo con menor dist[] conocida y relajar sus aristas. Garantiza distancias mínimas con pesos no negativos.' },
      { q: '¿Qué es relajar una arista (u→v, w)?', a: 'Si dist[u]+w < dist[v]: actualizar dist[v]=dist[u]+w y prev[v]=u.' },
      { q: '¿Por qué Dijkstra falla con pesos negativos?', a: 'Asume que al extraer el nodo mínimo su distancia es definitiva. Los pesos negativos rompen esta garantía.' },
      { q: 'Complejidad de Dijkstra con PQ', a: 'O((V+E)·log V). Cada nodo se extrae una vez (V log V) y cada arista puede causar un decreaseKey (E log V).' },
    ],
  },
  {
    id: 8, folder: 'semana8',
    teoria: [
      { n: 'Algoritmos voraces', f: '21 Algoritmos voraces.pdf' },
      { n: 'Ruta en carretera', f: '22 Ruta en carretera.pdf' },
      { n: 'Mochila real', f: '23 Problema de la mochila real.pdf' },
    ],
    problemas: [
      { n: 'Agujeros en la manguera', f: 'prob-Agujeros en la manguera.pdf' },
      { n: 'Comienza la temporada', f: 'prob-Comienza la temporada.pdf' },
      { n: 'Maratón de cine de terror', f: 'prob-Maratón de cine de terror.pdf' },
      { n: '¡Nos invaden!', f: 'prob-¡Nos invaden!.pdf' },
      { n: 'Planificación de conferencias', f: 'prob-Planificación de conferencias.pdf' },
    ],
    flashcards: [
      { q: '¿Cuándo funciona un greedy?', a: 'Cuando el problema tiene: 1) propiedad de elección greedy (decisión local → óptimo global) y 2) subestructura óptima.' },
      { q: 'Selección de actividades: ¿qué criterio?', a: 'Ordenar por tiempo de FIN ascendente. Seleccionar la primera compatible siempre. Maximiza el número de actividades.' },
      { q: 'Mochila real: ¿qué criterio?', a: 'Ordenar por ratio valor/peso descendente. Tomar objetos completos; si el último no cabe entero, tomar la fracción. O(n log n).' },
      { q: '¿En qué se diferencia mochila real de mochila 0/1?', a: 'Real: fraccionable → greedy funciona. 0/1: indivisible → necesita programación dinámica.' },
    ],
  },
  {
    id: 9, folder: 'semana9',
    teoria: [
      { n: 'Tiempo mínimo en sistema', f: '24 Tiempo en el sistema mínimo.pdf' },
      { n: 'Tareas con plazo y beneficio', f: '25 Tareas con plazo y beneficio.pdf' },
    ],
    problemas: [
      { n: 'Carreras de coches', f: 'prob-Carreras de coches.pdf' },
      { n: 'El alienígena infiltrado', f: 'prob-El alienígena infiltrado.pdf' },
      { n: '¡En primera línea de playa!', f: 'prob-¡En primera línea de playa!.pdf' },
      { n: 'Necesitamos agua', f: 'prob-Necesitamos agua.pdf' },
      { n: 'Telesillas', f: 'prob-Telesillas.pdf' },
    ],
    flashcards: [
      { q: 'Regla SPT: ¿qué hace?', a: 'Shortest Processing Time First: ordenar trabajos por tiempo de proceso ascendente. Minimiza el tiempo total en el sistema.' },
      { q: '¿Cómo se demuestra SPT?', a: 'Por exchange argument: si dos trabajos consecutivos están en orden incorrecto (t_i > t_j), intercambiarlos reduce la suma de tiempos. Contradicción con optimalidad.' },
      { q: 'Deadline scheduling: algoritmo', a: 'Ordenar por beneficio desc. Para cada tarea, insertar en la última ranura libre antes de su deadline. Si no hay ranura → descartar.' },
      { q: '¿Cómo buscar ranuras eficientemente?', a: 'Con Union-Find: find(d) = última ranura libre ≤ d. Al usar ranura r, unite(r, r-1) para que el siguiente find salte a r-1.' },
    ],
  },
  {
    id: 10, folder: 'semana10',
    teoria: [
      { n: 'Programación dinámica', f: '26 Programación dinámica-3.pdf' },
      { n: 'Cambio de monedas', f: '27 Problema del cambio de monedas.pdf' },
    ],
    problemas: [
      { n: 'Cambio exacto', f: 'prob-Cambio exacto.pdf' },
      { n: 'Construyendo dianas', f: 'prob-Construyendo dianas.pdf' },
      { n: 'Esquivando las obras en los cruces', f: 'prob-Esquivando las obras en los cruces.pdf' },
      { n: 'La cuerda de la cometa', f: 'prob-La cuerda de la cometa.pdf' },
      { n: '¿Por dónde hay que subir?', f: 'prob-¿Por dónde hay que subir?.pdf' },
    ],
    flashcards: [
      { q: '¿Cuándo se usa programación dinámica?', a: 'Cuando hay subestructura óptima (óptimo contiene subóptimos) y solapamiento de subproblemas (mismos subproblemas se repiten).' },
      { q: 'Diferencia memoización vs tabulación', a: 'Memoización (top-down): recursión + caché, solo resuelve lo necesario. Tabulación (bottom-up): tabla iterativa, resuelve todo. Misma complejidad.' },
      { q: 'Recurrencia del cambio de monedas', a: 'dp[0]=0. dp[i] = min(dp[i−c]+1) para toda moneda c≤i. dp[i]=∞ si no alcanzable.' },
      { q: '¿Por qué el greedy falla en cambio de monedas?', a: 'Con monedas arbitrarias el mejor ratio puede no dar la solución óptima. Ejemplo: {1,3,4} e importe 6: greedy=4+1+1=3, DP=3+3=2.' },
      { q: '¿Cómo reconstruir la solución DP?', a: 'Guardar which[i] = moneda usada para dp[i]. Reconstruir: mientras importe>0, tomar which[importe] y restar.' },
    ],
  },
];

export const SEMANAS: Semana[] = CURRICULUM_BASE.map((c, i) => ({
  ...c,
  titulo: LECCIONES[i].titulo,
  sub: LECCIONES[i].sub,
  emoji: LECCIONES[i].emoji,
  color: LECCIONES[i].color,
  bg: LECCIONES[i].bg,
  secciones: LECCIONES[i].secciones,
}));
