'use strict';
/**
 * extract-tests.js
 * OCR de imágenes "Cuestionario*.png" en semana1-11 → JSON de preguntas tipo test.
 * Uso: node extract-tests.js [--semana 4]
 *
 * Requiere: sharp en el directorio padre (../node_modules/sharp)
 * Salida:   algopath/generated_tests/semanaX/cuestionario_tipo.json
 */

const fs   = require('fs');
const path = require('path');

// ── sharp desde la raíz del mono-repo ─────────────────────────────────────
let sharp;
try {
  sharp = require(path.join(__dirname, '..', 'node_modules', 'sharp'));
} catch {
  try { sharp = require('sharp'); } catch {
    console.error('❌  sharp no encontrado. Instala: npm install sharp (en la raíz o en algopath)');
    process.exit(1);
  }
}

// ── Cargar .env ────────────────────────────────────────────────────────────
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
if (!apiKey) { console.error('❌  OPENAI_API_KEY no definida.'); process.exit(1); }

// ── Configuración ──────────────────────────────────────────────────────────
const APP_DIR  = __dirname;
const OUT_DIR   = path.join(APP_DIR, 'generated_tests');
const MODEL     = 'gpt-4o';
const MAX_H     = 3000;   // px máximo por chunk antes de dividir
const OVERLAP   = 80;     // solapamiento entre chunks
const MAX_RETRY = 4;

const SEMANA_TEMAS = {
  1: 'Árboles AVL',
  2: 'Colas de Prioridad y Montículos',
  3: 'Heapsort e IndexPQ',
  4: 'Grafos No Dirigidos',
  5: 'Grafos Dirigidos',
  6: 'Conjuntos Disjuntos y ARM',
  7: 'Caminos Mínimos (Dijkstra)',
  8: 'Algoritmos Voraces I',
  9: 'Algoritmos Voraces II',
  10: 'Programación Dinámica',
};

const filterSemana = process.argv.includes('--semana')
  ? parseInt(process.argv[process.argv.indexOf('--semana') + 1], 10)
  : null;

// ── System prompt ──────────────────────────────────────────────────────────
const SYSTEM = `Eres un extractor de preguntas tipo test de examen universitario.
Recibirás una o varias imágenes (chunks de la misma pantalla) que muestran preguntas de un cuestionario sobre algoritmos y estructuras de datos.

EXTRAE cada pregunta y devuelve UN ARRAY JSON plano. SIN bloques markdown. SIN texto fuera del JSON.

Cada objeto del array debe tener EXACTAMENTE esta estructura:
{
  "pregunta": "texto completo del enunciado, fiel al original",
  "opciones": {
    "a": "texto opción a",
    "b": "texto opción b",
    "c": "texto opción c",
    "d": "texto opción d (si existe)"
  },
  "correcta": "letra de la opción correcta (deducible por la marca verde, check o asterisco en la imagen)",
  "explicacion": "texto de la retroalimentación/explicación si aparece en la imagen, o cadena vacía",
  "revision_manual": false
}

REGLAS:
- Si no puedes determinar la respuesta correcta con certeza, pon "revision_manual": true y "correcta": "".
- Si una pregunta tiene solo 3 opciones, incluye solo a, b, c en opciones.
- Transcribe los enunciados y opciones con total fidelidad, incluyendo fórmulas, notación matemática y código.
- NO inventes preguntas. Solo extrae las que aparecen en la imagen.
- Devuelve [] si no encuentras ninguna pregunta.`;

// ── Dividir imagen en chunks ───────────────────────────────────────────────
async function splitImage(filePath) {
  const meta = await sharp(filePath).metadata();
  const chunks = [];

  if (meta.height <= MAX_H) {
    const buf = await sharp(filePath).jpeg({ quality: 85 }).toBuffer();
    chunks.push(buf.toString('base64'));
  } else {
    let y = 0;
    while (y < meta.height) {
      const h = Math.min(MAX_H, meta.height - y);
      const buf = await sharp(filePath)
        .extract({ left: 0, top: y, width: meta.width, height: h })
        .jpeg({ quality: 85 })
        .toBuffer();
      chunks.push(buf.toString('base64'));
      y += h;
      if (y < meta.height) y -= OVERLAP;
    }
  }
  return chunks;
}

// ── Llamada a GPT-4o vision ────────────────────────────────────────────────
async function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function extractWithVision(chunks, semana, tipo) {
  const imageContent = chunks.map(b64 => ({
    type: 'image_url',
    image_url: { url: `data:image/jpeg;base64,${b64}`, detail: 'high' },
  }));

  const userMsg = `Semana: ${semana} — Tema: ${SEMANA_TEMAS[semana] ?? `Semana ${semana}`}
Tipo: ${tipo}

Extrae TODAS las preguntas tipo test visibles en estas imágenes (${chunks.length} chunk(s) de la misma pantalla, en orden).`;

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
          { role: 'system', content: SYSTEM },
          { role: 'user',   content: [{ type: 'text', text: userMsg }, ...imageContent] },
        ],
        max_tokens:  4096,
        temperature: 0.05,
      }),
    });

    if (res.status === 429) {
      const txt   = await res.text();
      const match = txt.match(/try again in ([\d.]+)s/i);
      const wait  = match ? Math.ceil(parseFloat(match[1]) * 1000) + 1000 : attempt * 12000;
      console.log(`    ⏳ rate-limit — esperando ${Math.round(wait/1000)}s…`);
      await sleep(wait);
      lastErr = new Error('Rate limit');
      continue;
    }

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`OpenAI ${res.status}: ${err.slice(0, 300)}`);
    }

    const data = await res.json();
    let content = data.choices[0].message.content.trim()
      .replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();

    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed)) throw new Error('La respuesta no es un array JSON');
    return parsed;
  }
  throw lastErr ?? new Error('Máximo de reintentos');
}

// ── Inferir tipo desde el nombre del archivo ───────────────────────────────
function inferTipo(fileName) {
  const f = fileName.toLowerCase();
  if (f.includes('autoevaluaci')) return 'autoevaluacion';
  if (f.includes('control'))      return 'control';
  return 'cuestionario';
}

// ── Procesar un archivo de imagen ──────────────────────────────────────────
async function processImage(semana, filePath) {
  const fileName = path.basename(filePath);
  const tipo     = inferTipo(fileName);
  const outDir   = path.join(OUT_DIR, `semana${semana}`);
  const slug     = tipo + '_' + semana;
  const outFile  = path.join(outDir, `${slug}.json`);

  if (fs.existsSync(outFile)) {
    const existing = JSON.parse(fs.readFileSync(outFile, 'utf8'));
    console.log(`  [skip]  semana${semana}/${slug}.json (${existing.length} preguntas ya extraídas)`);
    return { status: 'skip', count: existing.length };
  }

  fs.mkdirSync(outDir, { recursive: true });

  console.log(`  [→]  semana${semana} [${tipo}] ${fileName.slice(0, 60)}…`);

  const chunks = await splitImage(filePath);
  console.log(`       ${chunks.length} chunk(s)`);

  const rawQuestions = await extractWithVision(chunks, semana, tipo);

  // Enrich with metadata
  const questions = rawQuestions
    .filter(q => q && typeof q.pregunta === 'string' && q.pregunta.trim())
    .map((q, i) => ({
      id:       `semana${semana}_${tipo}_q${String(i + 1).padStart(3, '0')}`,
      semana,
      tipo,
      tema:     SEMANA_TEMAS[semana] ?? `Semana ${semana}`,
      pregunta: q.pregunta?.trim() ?? '',
      opciones: {
        a: q.opciones?.a?.trim() ?? '',
        b: q.opciones?.b?.trim() ?? '',
        ...(q.opciones?.c ? { c: q.opciones.c.trim() } : {}),
        ...(q.opciones?.d ? { d: q.opciones.d.trim() } : {}),
      },
      correcta:        (q.correcta ?? '').trim().toLowerCase(),
      explicacion:     (q.explicacion ?? '').trim(),
      fuente:          fileName,
      revision_manual: !!q.revision_manual,
    }));

  fs.writeFileSync(outFile, JSON.stringify(questions, null, 2), 'utf8');
  console.log(`  [✓]  ${questions.length} preguntas → generated_tests/semana${semana}/${slug}.json`);
  return { status: 'ok', count: questions.length };
}

// ── Recolectar imágenes ────────────────────────────────────────────────────
function collectImages() {
  const result = [];
  for (let s = 1; s <= 11; s++) {
    if (filterSemana && s !== filterSemana) continue;
    const dir = path.join(APP_DIR, `semana${s}`);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).sort()) {
      if (f.startsWith('Cuestionario') && /\.(png|jpg|jpeg)$/i.test(f)) {
        result.push({ semana: s, filePath: path.join(dir, f) });
      }
    }
  }
  return result;
}

// ── Main ───────────────────────────────────────────────────────────────────
async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const images = collectImages();
  console.log(`\n📸  ${images.length} imágenes Cuestionario encontradas`);
  if (filterSemana) console.log(`🔍  Filtrando semana ${filterSemana}`);
  console.log('');

  let ok = 0, skip = 0, fail = 0, totalQ = 0;
  const failed = [];

  for (const { semana, filePath } of images) {
    try {
      const result = await processImage(semana, filePath);
      if (result.status === 'ok')   { ok++;   totalQ += result.count; }
      else                          { skip++;  totalQ += result.count; }
    } catch (e) {
      console.error(`  [✗]  semana${semana} ${path.basename(filePath)}: ${e.message}`);
      failed.push({ semana, file: path.basename(filePath), error: e.message });
      fail++;
    }
  }

  console.log(`\n${'─'.repeat(60)}`);
  console.log(`✅  Procesados: ${ok}  |  ⏭  Saltados: ${skip}  |  ❌  Errores: ${fail}`);
  console.log(`❓  Total preguntas extraídas: ${totalQ}`);
  console.log(`📁  JSONs en: generated_tests/`);

  if (failed.length) {
    console.log('\nErrores:');
    failed.forEach(f => console.log(`  - S${f.semana} ${f.file}: ${f.error}`));
  }
}

main().catch(e => { console.error(e); process.exit(1); });
