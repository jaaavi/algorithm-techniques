import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const TESTS_DIR = path.join(process.cwd(), 'generated_tests');

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const semanaFilter = searchParams.get('semana');
  const tipoFilter   = searchParams.get('tipo');

  const all: unknown[] = [];

  if (!fs.existsSync(TESTS_DIR)) {
    return NextResponse.json([]);
  }

  for (let s = 1; s <= 11; s++) {
    if (semanaFilter && String(s) !== semanaFilter) continue;
    const dir = path.join(TESTS_DIR, `semana${s}`);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
      if (tipoFilter && !f.startsWith(tipoFilter)) continue;
      try {
        const qs = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
        if (Array.isArray(qs)) all.push(...qs);
      } catch { /* skip */ }
    }
  }

  return NextResponse.json(all);
}
