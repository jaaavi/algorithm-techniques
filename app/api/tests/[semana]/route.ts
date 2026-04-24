import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const TESTS_DIR = path.join(process.cwd(), 'generated_tests');

export async function GET(
  req: NextRequest,
  { params }: { params: { semana: string } }
) {
  const semana = parseInt(params.semana, 10);
  if (isNaN(semana)) return NextResponse.json({ error: 'Semana inválida' }, { status: 400 });

  const dir = path.join(TESTS_DIR, `semana${semana}`);
  if (!fs.existsSync(dir)) return NextResponse.json([]);

  const all: unknown[] = [];
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
    try {
      const qs = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (Array.isArray(qs)) all.push(...qs);
    } catch { /* skip */ }
  }

  return NextResponse.json(all);
}
