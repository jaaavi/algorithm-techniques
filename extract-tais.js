'use strict';
/**
 * extract-tais.js
 * Extrae todos los PDFs de semana1-10 y los estructura con GPT-4o.
 * - PDFs "prob-*.pdf"  → problemas JSON  (semana-json/semanaX/problemas/)
 * - El resto           → teoría JSON     (semana-json/semanaX/teoria/)
 *
 * Uso: node extract-tais.js [--semana 4] [--tipo teoria|problemas]
 */

const fs   = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const os   = require('os');

// ── Cargar .env desde la raíz del repo ─────────────────────────────────────
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const t = line.trim();
    if (t && !t.startsWith('#')) {
      const eq = t.indexOf('=');
      if (eq > 0) {
        const k = t.slice(0, eq).trim();
        const v = t.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
        if (!process.env[k]) process.env[k] = v;
      }
    }
  }
}

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error('❌  OPENAI_API_KEY no está definida.');
  process.exit(1);
}

// ── Configuración ──────────────────────────────────────────────────────────
const APP_DIR  = __dirname;
const OUT_DIR   = path.join(APP_DIR, 'semana-json');
const MODEL     = 'gpt-4o';
const MAX_RETRY = 5;

// Parsear flags CLI
const args = process.argv.slice(2);
const filterSemana = args.includes('--semana')
  ? parseInt(args[args.indexOf('--semana') + 1], 10)
  : null;
const filterTipo = args.includes('--tipo')
  ? args[args.indexOf('--tipo') + 1]
  : null; // 'teoria' | 'problemas' | null (ambos)

// ── Script Python para PyMuPDF ─────────────────────────────────────────────
const PY_SCRIPT = path.join(os.tmpdir(), 'algopath_extract.py');
fs.writeFileSync(PY_SCRIPT, `
import fitz, sys, json
doc = fitz.open(sys.argv[1])
pages = []
for i, page in enumerate(doc):
    text = page.get_text().strip()
    if text:
        pages.append({'page': i + 1, 'text': text})
print(json.dumps(pages, ensure_ascii=False))
`);

function pdfToText(pdfPath) {
  const raw = execFileSync('python3', [PY_SCRIPT, pdfPath], {
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  });
  const pages = JSON.parse(raw);
  if (!pages.length) throw new Error('PDF sin texto extraíble (posiblemente solo imágenes).');
  return pages.map(p => `=== Página ${p.page} ===\n${p.text}`).join('\n\n');
}

// ── Prompts ────────────────────────────────────────────────────────────────
const PROMPT_TEORIA = `Eres un pedagogo experto en algoritmia. Recibirás el texto extraído de unas diapositivas sobre algoritmos y estructuras de datos. Extrae todo el contenido educativo y devuelve UN ÚNICO JSON con exactamente esta estructura. SIN markdown, SIN texto fuera del JSON.

{
  "semana": <número entero>,
  "tipo": "teoria",
  "archivo": "<nombre del archivo PDF>",
  "titulo": "<título del tema>",
  "resumen": "<2-4 frases describiendo el tema>",
  "conceptos_clave": ["<concepto 1>", "<concepto 2>", "..."],
  "secciones": [
    {
      "id": "<slug corto sin espacios>",
      "titulo": "<título de la sección>",
      "contenido": "<explicación completa, conservando toda la información relevante del texto>",
      "codigo": "<código C++ si aparece en la sección, sino null>",
      "complejidad": "<complejidad si se menciona en la sección, sino null>"
    }
  ],
  "complejidades": {
    "<operacion>": "<complejidad>"
  },
  "formulas_importantes": ["<fórmula 1>", "<fórmula 2>"],
  "flashcards_extra": [
    {"q": "<pregunta de repaso>", "a": "<respuesta concisa>"}
  ],
  "errores_frecuentes": ["<error común 1>", "<error común 2>"],
  "aplicaciones": ["<dónde se usa este algoritmo/estructura en problemas reales>"]
}

REGLAS:
- Conserva TODA la información técnica del PDF: fórmulas, pseudocódigo, complejidades, propiedades.
- El código debe ser C++ válido, fiel al del PDF.
- Las secciones deben reflejar la estructura real del PDF (no inventar).
- Genera 3-6 flashcards_extra útiles para el repaso.
- Devuelve SOLO el JSON.`;

const PROMPT_PROBLEMA = `Eres un analizador pedagógico de problemas de algoritmia. Recibirás el texto de un enunciado de problema. Devuelve UN ÚNICO JSON con esta estructura exacta. SIN markdown, SIN texto fuera del JSON.

{
  "semana": <número entero>,
  "tipo": "problema",
  "archivo": "<nombre del archivo PDF>",
  "id": "<slug único: usa el nombre del problema en minúsculas con guiones bajos>",
  "titulo": "<título del problema>",
  "tema": "<AVL | Heaps | Heapsort/IndexPQ | Grafos No Dirigidos | Grafos Dirigidos | Union-Find/ARM | Caminos Mínimos | Greedy I | Greedy II | Programación Dinámica>",
  "dificultad": <1-5>,
  "enunciado": "<texto completo y fiel del enunciado>",
  "entrada": "<descripción de la entrada>",
  "salida": "<qué debe devolver o imprimir>",
  "restricciones": "<restricciones numéricas o 'No especificadas'>",
  "ejemplo": {
    "input": "<ejemplo de entrada si aparece, sino null>",
    "output": "<ejemplo de salida si aparece, sino null>"
  },
  "tags": ["<4-6 etiquetas relevantes>"],
  "como_reconocerlo": "<patrón que identifica este tipo de problema>",
  "idea_clave": "<insight o decisión algorítmica central>",
  "estrategia": ["<paso 1>", "<paso 2>", "..."],
  "plantilla_codigo": "<esqueleto C++ con la estructura sin la solución completa>",
  "pistas": ["<pista 1: orienta sin desvelar>", "<pista 2: más específica>"],
  "solucion_codigo": "<solución C++ completa si se puede deducir del enunciado, sino cadena vacía>",
  "explicacion": "<3-5 frases sobre qué hace el algoritmo, por qué funciona, complejidad>",
  "errores_comunes": ["<error 1>", "<error 2>"]
}

REGLAS:
- Transcribe el enunciado con total fidelidad.
- La plantilla debe mostrar la estructura (firma, bucles vacíos, comentarios).
- Las pistas deben orientar sin revelar la solución.
- Devuelve SOLO el JSON.`;

// ── Llamada a OpenAI con retry ─────────────────────────────────────────────
async function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function callGPT(systemPrompt, userContent) {
  let lastErr;
  for (let attempt = 1; attempt <= MAX_RETRY; attempt++) {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user',   content: userContent  },
        ],
        max_tokens:  4096,
        temperature: 0.1,
      }),
    });

    if (res.status === 429) {
      const txt   = await res.text();
      const match = txt.match(/try again in ([\d.]+)s/i);
      const wait  = match ? Math.ceil(parseFloat(match[1]) * 1000) + 500 : attempt * 10000;
      console.log(`    ⏳ rate-limit — esperando ${Math.round(wait / 1000)}s (intento ${attempt}/${MAX_RETRY})…`);
      await sleep(wait);
      lastErr = new Error('Rate limit (429)');
      continue;
    }

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`OpenAI ${res.status}: ${err.slice(0, 300)}`);
    }

    const data = await res.json();
    let content = data.choices[0].message.content.trim()
      .replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();

    JSON.parse(content); // valida
    return content;
  }
  throw lastErr ?? new Error('Máximo de reintentos alcanzado');
}

// ── Recolectar PDFs ────────────────────────────────────────────────────────
function collectPdfs() {
  const results = [];
  for (let s = 1; s <= 10; s++) {
    if (filterSemana && s !== filterSemana) continue;
    const dir = path.join(APP_DIR, `semana${s}`);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).sort()) {
      if (!f.toLowerCase().endsWith('.pdf')) continue;
      const tipo = f.toLowerCase().startsWith('prob-') ? 'problemas' : 'teoria';
      if (filterTipo && tipo !== filterTipo) continue;
      results.push({ semana: s, tipo, file: f, fullPath: path.join(dir, f) });
    }
  }
  return results;
}

// ── Procesar un PDF ────────────────────────────────────────────────────────
async function processPdf({ semana, tipo, file, fullPath }) {
  const outDir  = path.join(OUT_DIR, `semana${semana}`, tipo);
  const slug    = path.basename(file, '.pdf')
    .toLowerCase()
    .replace(/^prob-/i, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const outFile = path.join(outDir, `${slug}.json`);

  if (fs.existsSync(outFile)) {
    console.log(`  [skip]  ${outFile.replace(APP_DIR, '')}`);
    return { status: 'skip' };
  }

  fs.mkdirSync(outDir, { recursive: true });

  let text;
  try {
    text = pdfToText(fullPath);
  } catch (e) {
    console.warn(`  [warn]  ${file}: ${e.message} — saltando`);
    return { status: 'skip', reason: e.message };
  }

  const semanaNames = {
    1:  'AVL', 2:  'Heaps', 3:  'Heapsort/IndexPQ',
    4:  'Grafos No Dirigidos', 5:  'Grafos Dirigidos',
    6:  'Union-Find/ARM', 7:  'Caminos Mínimos',
    8:  'Greedy I', 9:  'Greedy II', 10: 'Programación Dinámica',
  };

  const prompt   = tipo === 'problemas' ? PROMPT_PROBLEMA : PROMPT_TEORIA;
  const userMsg  = tipo === 'problemas'
    ? `Semana: ${semana} (tema: ${semanaNames[semana]})\nArchivo: ${file}\n\nTEXTO DEL PDF:\n${text}`
    : `Semana: ${semana} (tema: ${semanaNames[semana]})\nArchivo: ${file}\n\nTEXTO DE LAS DIAPOSITIVAS:\n${text}`;

  const json = await callGPT(prompt, userMsg);
  fs.writeFileSync(outFile, json, 'utf8');
  return { status: 'ok', outFile };
}

// ── Main ───────────────────────────────────────────────────────────────────
async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const pdfs = collectPdfs();
  const teoria    = pdfs.filter(p => p.tipo === 'teoria').length;
  const problemas = pdfs.filter(p => p.tipo === 'problemas').length;

  console.log(`\n📚  ${pdfs.length} PDFs encontrados (${teoria} teoría + ${problemas} problemas)`);
  if (filterSemana) console.log(`🔍  Filtrando semana ${filterSemana}`);
  if (filterTipo)   console.log(`🔍  Filtrando tipo: ${filterTipo}`);
  console.log('');

  const counters = { ok: 0, skip: 0, fail: 0 };
  const failed   = [];

  for (const pdf of pdfs) {
    const label = `S${pdf.semana} [${pdf.tipo}] ${pdf.file}`;
    console.log(`[→]  ${label}`);
    try {
      const result = await processPdf(pdf);
      if (result.status === 'ok') {
        console.log(`[✓]  → ${path.relative(APP_DIR, result.outFile)}`);
        counters.ok++;
      } else {
        counters.skip++;
      }
    } catch (e) {
      console.error(`[✗]  ${label}: ${e.message}`);
      failed.push({ label, error: e.message });
      counters.fail++;
    }
  }

  console.log(`\n${'─'.repeat(60)}`);
  console.log(`✅  Procesados: ${counters.ok}  |  ⏭  Saltados: ${counters.skip}  |  ❌  Errores: ${counters.fail}`);
  console.log(`📁  JSONs en: semana-json/`);
  if (failed.length) {
    console.log('\nPDFs con error:');
    failed.forEach(f => console.log(`  - ${f.label}: ${f.error}`));
  }
}

main().catch(e => { console.error(e); process.exit(1); });
