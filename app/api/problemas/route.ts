import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const SEMANA_JSON_DIR = path.join(process.cwd(), 'semana-json');

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const semanaFilter = searchParams.get('semana');

  const allProblemas: unknown[] = [];

  for (let s = 1; s <= 10; s++) {
    if (semanaFilter && String(s) !== semanaFilter) continue;
    const dir = path.join(SEMANA_JSON_DIR, `semana${s}`, 'problemas');
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
        allProblemas.push(data);
      } catch { /* skip */ }
    }
  }

  return NextResponse.json(allProblemas);
}
