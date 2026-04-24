import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const SEMANA_JSON_DIR = path.join(process.cwd(), 'semana-json');

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const slug = params.id;

  for (let s = 1; s <= 10; s++) {
    const dir = path.join(SEMANA_JSON_DIR, `semana${s}`, 'problemas');
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
        if (data.id === slug || f.replace('.json', '') === slug) {
          return NextResponse.json(data);
        }
      } catch { /* skip */ }
    }
  }

  return NextResponse.json({ error: 'Problema no encontrado' }, { status: 404 });
}
